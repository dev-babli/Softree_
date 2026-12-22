'use client'

import { AddIcon, ChevronDownIcon, ChevronUpIcon, SparklesIcon } from '@sanity/icons'
import { Badge, Box, Button, Card, Flex, Inline, Stack, Text, TextArea } from '@sanity/ui'
import { useCallback, useMemo, useState } from 'react'
import { type ObjectInputProps, PatchEvent, set } from 'sanity'
import {
  parseBulkArchitectureText,
  SAMPLE_BULK_ARCHITECTURE,
} from '@/cms/lib/studio/parseBulkArchitecture'

type ArchValue = {
  diagramImage?: unknown
  inputs?: Array<{ _key?: string; title?: string; subtitle?: string }>
  hubTitle?: string
  hubSteps?: string[]
  outputs?: Array<{ _key?: string; title?: string; subtitle?: string }>
}

export default function BulkArchitectureInput(props: ObjectInputProps) {
  const { value, onChange, readOnly, renderDefault } = props
  const current = useMemo(() => (value as ArchValue | undefined) || {}, [value])

  const [showBulk, setShowBulk] = useState(false)
  const [bulkText, setBulkText] = useState('')
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; message: string } | null>(null)

  const handleApplyBulk = useCallback(() => {
    const parsed = parseBulkArchitectureText(bulkText)
    const hasAny =
      Boolean(parsed.inputs?.length) ||
      Boolean(parsed.hubTitle) ||
      Boolean(parsed.hubSteps?.length) ||
      Boolean(parsed.outputs?.length)

    if (!hasAny) {
      setStatus({
        type: 'err',
        message: 'Could not detect Inputs, Hub, Steps, or Outputs. Use the sample template format below.',
      })
      return
    }

    const nextValue: ArchValue = {
      ...current,
      ...(parsed.inputs ? { inputs: parsed.inputs } : {}),
      ...(parsed.hubTitle ? { hubTitle: parsed.hubTitle } : {}),
      ...(parsed.hubSteps ? { hubSteps: parsed.hubSteps } : {}),
      ...(parsed.outputs ? { outputs: parsed.outputs } : {}),
    }

    onChange(PatchEvent.from(set(nextValue)))

    const summaryParts = [
      parsed.inputs ? `${parsed.inputs.length} inputs` : null,
      parsed.hubTitle ? 'hub title' : null,
      parsed.hubSteps ? `${parsed.hubSteps.length} hub steps` : null,
      parsed.outputs ? `${parsed.outputs.length} outputs` : null,
    ].filter(Boolean)

    setStatus({
      type: 'ok',
      message: `Applied ${summaryParts.join(', ')} cleanly.`,
    })
    setBulkText('')
  }, [bulkText, current, onChange])

  const counts = {
    inputs: current.inputs?.length || 0,
    steps: current.hubSteps?.length || 0,
    outputs: current.outputs?.length || 0,
  }

  return (
    <Stack space={3}>
      <Card padding={3} radius={2} border tone="primary">
        <Stack space={3}>
          <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
            <Box>
              <Text size={1} weight="semibold">
                Bulk Paste Solution Architecture
              </Text>
              <Box marginTop={1}>
                <Inline space={2}>
                  <Badge tone={counts.inputs > 0 ? 'positive' : 'default'} fontSize={0}>
                    Inputs: {counts.inputs}/3
                  </Badge>
                  <Badge tone={current.hubTitle ? 'positive' : 'default'} fontSize={0}>
                    Hub: {current.hubTitle ? 'Set' : 'Empty'}
                  </Badge>
                  <Badge tone={counts.steps > 0 ? 'positive' : 'default'} fontSize={0}>
                    Steps: {counts.steps}/5
                  </Badge>
                  <Badge tone={counts.outputs > 0 ? 'positive' : 'default'} fontSize={0}>
                    Outputs: {counts.outputs}/3
                  </Badge>
                </Inline>
              </Box>
            </Box>

            <Button
              mode="ghost"
              tone="primary"
              fontSize={1}
              icon={showBulk ? ChevronUpIcon : ChevronDownIcon}
              text={showBulk ? 'Hide Bulk Paste' : 'Bulk Paste Diagram'}
              disabled={Boolean(readOnly)}
              onClick={() => setShowBulk((v) => !v)}
            />
          </Flex>

          {showBulk ? (
            <Stack space={3}>
              <Text size={1} muted>
                Paste Inputs, Hub title, Steps, and Outputs all at once. Use <strong>Title | Subtitle</strong> on each line for input and output cards.
              </Text>

              <TextArea
                rows={11}
                value={bulkText}
                placeholder={SAMPLE_BULK_ARCHITECTURE}
                onChange={(e) => setBulkText(e.currentTarget.value)}
                disabled={Boolean(readOnly)}
              />

              <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
                <Button
                  mode="ghost"
                  fontSize={1}
                  icon={SparklesIcon}
                  text="Fill Sample Format"
                  disabled={Boolean(readOnly)}
                  onClick={() => setBulkText(SAMPLE_BULK_ARCHITECTURE)}
                />
                <Button
                  tone="primary"
                  fontSize={1}
                  icon={AddIcon}
                  text="Apply to Architecture"
                  disabled={Boolean(readOnly) || !bulkText.trim()}
                  onClick={handleApplyBulk}
                />
              </Flex>

              {status ? (
                <Card padding={2} radius={2} border tone={status.type === 'ok' ? 'positive' : 'critical'}>
                  <Text size={1}>{status.message}</Text>
                </Card>
              ) : null}
            </Stack>
          ) : null}
        </Stack>
      </Card>

      {renderDefault(props)}
    </Stack>
  )
}
