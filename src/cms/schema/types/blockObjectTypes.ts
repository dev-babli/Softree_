import { defineArrayMember, defineField, defineType } from 'sanity'
import ContentTableInput from '@/cms/studio/inputs/ContentTableInput'

export const calloutBlockType = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'variant',
      title: 'Style',
      type: 'string',
      options: {
        list: [
          { title: 'Info', value: 'info' },
          { title: 'Tip', value: 'tip' },
          { title: 'Warning', value: 'warning' },
        ],
        layout: 'radio',
      },
      initialValue: 'info',
    }),
    defineField({ name: 'title', title: 'Title (optional)', type: 'string' }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'text', variant: 'variant' },
    prepare({ title, subtitle, variant }) {
      return {
        title: title || 'Callout',
        subtitle: `${variant || 'info'} · ${subtitle?.slice(0, 72) || ''}`,
      }
    },
  },
})

export const ctaButtonBlockType = defineType({
  name: 'ctaButton',
  title: 'Call to action',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Link URL',
      type: 'url',
      validation: (Rule) =>
        Rule.required().uri({
          allowRelative: true,
          scheme: ['http', 'https', 'mailto', 'tel'],
        }),
    }),
    defineField({
      name: 'style',
      title: 'Button style',
      type: 'string',
      options: {
        list: [
          { title: 'Primary', value: 'primary' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'href' },
  },
})

export const statHighlightBlockType = defineType({
  name: 'statHighlight',
  title: 'Stat highlight',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'e.g. 75%, 3x, $2M',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description (optional)',
      type: 'string',
    }),
  ],
  preview: {
    select: { title: 'value', subtitle: 'label' },
  },
})

export const contentTableBlockType = defineType({
  name: 'contentTable',
  title: 'Table',
  type: 'object',
  components: {
    input: ContentTableInput,
  },
  fields: [
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
    }),
    defineField({
      name: 'hasHeaderRow',
      title: 'First row is header',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tableRow',
          title: 'Row',
          fields: [
            defineField({
              name: 'cells',
              title: 'Cells',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      caption: 'caption',
      rows: 'rows',
    },
    prepare({ caption, rows }: { caption?: string; rows?: Array<{ cells?: string[] }> }) {
      const rowCount = Array.isArray(rows) ? rows.length : 0
      const firstRow = Array.isArray(rows) && rows[0]?.cells ? rows[0].cells.join(' | ') : ''
      return {
        title: caption || firstRow || 'Table',
        subtitle: `${rowCount} row${rowCount === 1 ? '' : 's'}`,
      }
    },
  },
})
