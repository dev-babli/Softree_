import { NextRequest, NextResponse } from 'next/server'

const EVENT_URI_RE = /^https:\/\/api\.calendly\.com\/scheduled_events\/[a-zA-Z0-9_-]+$/
const INVITEE_URI_RE = /^https:\/\/api\.calendly\.com\/scheduled_events\/[a-zA-Z0-9_-]+\/invitees\/[a-zA-Z0-9_-]+$/

type CalendlyEventPayload = {
  resource?: {
    uri?: string
    name?: string
    status?: string
    start_time?: string
    end_time?: string
    location?: {
      type?: string
      location?: string
      join_url?: string
    }
  }
}

type CalendlyInviteePayload = {
  resource?: {
    uri?: string
    name?: string
    email?: string
    reschedule_url?: string
    cancel_url?: string
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendBookingConfirmationEmail(params: {
  toEmail: string
  inviteeName?: string
  eventName: string
  startTime?: string
  joinUrl?: string
  rescheduleUrl?: string
}): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY?.trim()
  if (!resendKey || !params.toEmail) return false

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Softree Technology <onboarding@resend.dev>'
  const bcc = process.env.BOOKING_NOTIFY_EMAIL?.trim()
  const formattedTime = params.startTime
    ? new Date(params.startTime).toUTCString()
    : 'See your calendar invitation'

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#0f172a;line-height:1.6;">
      <h2 style="margin:0 0 12px;color:#ff461e;">${escapeHtml(params.eventName)}</h2>
      <p>Hi ${escapeHtml(params.inviteeName || 'there')},</p>
      <p>Your consultation with Softree Technology is confirmed.</p>
      <p><strong>Scheduled Time:</strong> ${escapeHtml(formattedTime)}</p>
      ${
        params.joinUrl
          ? `<p style="margin:20px 0;">
               <a href="${escapeHtml(params.joinUrl)}" style="display:inline-block;background:#ff461e;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold;">
                 Join Microsoft Teams Meeting
               </a>
             </p>
             <p style="font-size:13px;color:#475569;">Direct link: <a href="${escapeHtml(params.joinUrl)}">${escapeHtml(params.joinUrl)}</a></p>`
          : ''
      }
      ${
        params.rescheduleUrl
          ? `<p style="font-size:13px;color:#64748b;">Need to reschedule? <a href="${escapeHtml(params.rescheduleUrl)}">Manage your booking</a></p>`
          : ''
      }
    </div>
  `

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.toEmail],
        ...(bcc ? { bcc: [bcc] } : {}),
        subject: `Meeting Confirmed: ${params.eventName}`,
        html,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  let body: { eventUri?: unknown; inviteeUri?: unknown; checkOnly?: unknown }
  try {
    body = (await request.json()) as {
      eventUri?: unknown
      inviteeUri?: unknown
      checkOnly?: unknown
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 })
  }

  const eventUri = typeof body.eventUri === 'string' ? body.eventUri.trim() : ''
  const inviteeUri = typeof body.inviteeUri === 'string' ? body.inviteeUri.trim() : ''
  const checkOnly = body.checkOnly === true

  if (!eventUri || !EVENT_URI_RE.test(eventUri)) {
    return NextResponse.json({ ok: false, error: 'Invalid Calendly event URI' }, { status: 400 })
  }
  if (inviteeUri && !INVITEE_URI_RE.test(inviteeUri)) {
    return NextResponse.json({ ok: false, error: 'Invalid Calendly invitee URI' }, { status: 400 })
  }

  const token = process.env.CALENDLY_API_TOKEN?.trim()
  if (!token) {
    return NextResponse.json({
      ok: true,
      apiConfigured: false,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      emailSent: false,
    })
  }

  try {
    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    }

    const [eventRes, inviteeRes] = await Promise.all([
      fetch(eventUri, { headers, cache: 'no-store' }),
      inviteeUri ? fetch(inviteeUri, { headers, cache: 'no-store' }) : Promise.resolve(null),
    ])

    if (!eventRes.ok) {
      return NextResponse.json({
        ok: true,
        apiConfigured: false,
        emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
        emailSent: false,
      })
    }

    const eventJson = (await eventRes.json()) as CalendlyEventPayload
    const inviteeJson =
      inviteeRes && inviteeRes.ok ? ((await inviteeRes.json()) as CalendlyInviteePayload) : null

    const evt = eventJson.resource
    const inv = inviteeJson?.resource
    const rawJoin = evt?.location?.join_url || evt?.location?.location
    const safeJoinUrl =
      typeof rawJoin === 'string' && /^https?:\/\//i.test(rawJoin.trim()) ? rawJoin.trim() : undefined

    const booking = {
      eventName: evt?.name || 'Consultation with Softree Technology',
      status: evt?.status,
      startTime: evt?.start_time,
      endTime: evt?.end_time,
      joinUrl: safeJoinUrl,
      locationType: evt?.location?.type,
      inviteeName: inv?.name,
      inviteeEmail: inv?.email,
      rescheduleUrl: inv?.reschedule_url,
      cancelUrl: inv?.cancel_url,
    }

    let emailSent = false
    if (!checkOnly && booking.status !== 'canceled' && booking.inviteeEmail) {
      emailSent = await sendBookingConfirmationEmail({
        toEmail: booking.inviteeEmail,
        inviteeName: booking.inviteeName,
        eventName: booking.eventName,
        startTime: booking.startTime,
        joinUrl: booking.joinUrl,
        rescheduleUrl: booking.rescheduleUrl,
      })
    }

    const w3fKey = process.env.WEB3FORMS_ACCESS_KEY?.trim()
    if (!checkOnly && booking.status !== 'canceled' && w3fKey) {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: w3fKey,
          subject: `New Calendly Call Booked: ${booking.eventName}`,
          from_name: 'Softree Scheduler',
          email: booking.inviteeEmail || 'sales@softreetechnology.com',
          message: [
            `Event: ${booking.eventName}`,
            booking.inviteeName ? `Invitee: ${booking.inviteeName}` : null,
            booking.inviteeEmail ? `Email: ${booking.inviteeEmail}` : null,
            booking.startTime ? `Start: ${booking.startTime}` : null,
            booking.joinUrl ? `Teams Join Link: ${booking.joinUrl}` : null,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      }).catch(() => undefined)
    }

    return NextResponse.json({
      ok: true,
      apiConfigured: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      emailSent,
      booking,
    })
  } catch {
    return NextResponse.json({
      ok: true,
      apiConfigured: false,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      emailSent: false,
    })
  }
}
