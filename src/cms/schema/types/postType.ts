import {DocumentTextIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {BLOG_LAYOUT_RECIPES} from '@/lib/blog-layout-recipes'
import ComposerSectionsInput from '@/cms/studio/inputs/ComposerSectionsInput'
import PostEditorWelcome from '@/cms/studio/inputs/PostEditorWelcome'
import UniversalBlogFormInput from '@/cms/studio/inputs/UniversalBlogFormInput'
import InlineFaqArrayInput from '@/cms/studio/inputs/InlineFaqEditor'
import FocusKeywordInput from '@/cms/studio/inputs/FocusKeywordInput'
import SecondaryKeywordsInput from '@/cms/studio/inputs/SecondaryKeywordsInput'
import ServiceUrlInput from '@/cms/studio/inputs/ServiceUrlInput'
import {aiAssistExclude} from '@/cms/lib/studio/blockContentOptions'
import {fieldAi} from '@/cms/lib/studio/fieldAiOptions'
import {createSeoPreviewPanelField, createEditorProgressPanelField, createFaqAeoPanelField, createContentScorePanelField} from '@/cms/lib/studio/documentHelpers'
import {scheduledPublishAtField} from '@/cms/lib/studio/scheduledPublishField'
import {reviewStatusField} from '@/cms/lib/studio/reviewStatusField'
import {visibilityField} from '@/cms/lib/studio/visibilityField'
import {caseStudyComposerInsertMenu, caseStudyComposerMembers} from './caseStudyComposerBlocks'

const isComposerPost = ({document}: {document?: Record<string, unknown>}) =>
  (document?.displayMode as string | undefined) === 'composer'

const hideWhenClassic = ({document}: {document?: Record<string, unknown>}) =>
  !isComposerPost({document})

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
  components: {
    input: UniversalBlogFormInput,
  },
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'composer', title: 'Page composer'},
    {name: 'seo', title: 'SEO & AEO'},
    {name: 'publish', title: 'Publish'},
  ],
  fieldsets: [
    {name: 'advancedLayout', title: 'Advanced layout', options: {collapsible: true, collapsed: true}},
    {name: 'faqAeoSet', title: 'FAQ (required for publish)', options: {collapsible: false}},
    {name: 'pillarSubpageCtaSet', title: 'Service & Pillar Links', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'editorWelcome',
      title: 'Getting started',
      type: 'object',
      components: {
        input: PostEditorWelcome,
      },
      fields: [
        defineField({
          name: 'placeholder',
          type: 'string',
          hidden: true,
        }),
      ],
    }),
    defineField({
      name: 'title',
      title: 'Blog Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().min(10).max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {source: 'title', maxLength: 96, ...aiAssistExclude},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Introduction (Short Description)',
      type: 'text',
      rows: 3,
      group: 'content',
      description: fieldAi.excerpt.description,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'displayMode',
      title: 'Page display',
      type: 'string',
      group: 'composer',
      fieldset: 'advancedLayout',
      description:
        'Leave as Page composer for new posts. Switch to Classic only when editing a legacy article.',
      options: {
        list: [
          {title: 'Classic article', value: 'classic'},
          {title: 'Page composer (scroll sections)', value: 'composer'},
        ],
        layout: 'radio',
        ...aiAssistExclude,
      },
      initialValue: 'classic',
      hidden: true,
    }),
    defineField({
      name: 'layoutRecipe',
      title: 'Layout recipe',
      type: 'string',
      group: 'composer',
      description: 'Used by the AI content pipeline to pick section types. Editors can override.',
      hidden: hideWhenClassic,
      options: {
        list: BLOG_LAYOUT_RECIPES.map((recipe) => ({
          title: recipe.title,
          value: recipe.id,
        })),
      },
    }),
    defineField({
      name: 'composerSections',
      title: 'Page sections',
      type: 'array',
      group: 'composer',
      description: 'Stack narrative, metrics, FAQ, and other sections — same composer as case studies.',
      hidden: hideWhenClassic,
      of: caseStudyComposerMembers,
      components: {
        input: ComposerSectionsInput,
      },
      options: {
        insertMenu: caseStudyComposerInsertMenu,
      },
      validation: (Rule) =>
        Rule.custom((sections, context) => {
          const doc = context.document as {displayMode?: string}
          if (doc?.displayMode !== 'composer') return true
          if (!sections?.length) return 'Add at least one section for composer display mode'
          return true
        }),
    }),
    defineField({
      name: 'heroEyebrow',
      title: 'Hero eyebrow',
      type: 'string',
      group: 'composer',
      description: 'Small label above the title, e.g. "Microsoft 365 · June 2026"',
      hidden: hideWhenClassic,
    }),
    defineField({
      name: 'heroHighlights',
      title: 'Hero highlights',
      type: 'array',
      group: 'composer',
      hidden: hideWhenClassic,
      of: [
        defineArrayMember({
          type: 'object',
          name: 'heroHighlight',
          fields: [
            defineField({name: 'value', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'label', type: 'string', validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Article Content',
      type: 'blockContent',
      group: 'content',
      description: fieldAi.body.description,
      hidden: ({document}) => (document?.displayMode as string | undefined) === 'composer',
    }),
    defineField({
      name: 'keyTakeaway',
      title: 'Key Takeaway',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Concise executive takeaway displayed prominently on the blog article.',
    }),
    defineField({
      ...visibilityField,
      group: 'content',
      initialValue: 'published',
    }),
    defineField({
      name: 'status',
      title: 'Status (legacy)',
      type: 'string',
      group: 'content',
      hidden: true,
      readOnly: true,
      description: 'Synced from Website visibility on publish.',
      options: {
        list: [
          {title: 'Published', value: 'published'},
          {title: 'Draft', value: 'draft'},
          {title: 'Archived', value: 'archived'},
        ],
        layout: 'radio',
        ...aiAssistExclude,
      },
      initialValue: 'published',
    }),
    defineField({
      ...reviewStatusField,
      group: 'publish',
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      group: 'content',
      options: {
        hotspot: true,
        aiAssist: {
          imageInstructionField: 'featuredImagePrompt',
        },
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'featuredImagePrompt',
      title: 'Featured Image AI Prompt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Describe the featured image you want AI to generate. Leave empty to use the title and excerpt as context.',
      hidden: ({document}) => !!(document as { mainImage?: { asset?: unknown } })?.mainImage?.asset,
    }),
    defineField({
      name: 'categories',
      title: 'Category',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: {type: 'category'}})],
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      group: 'content',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      group: 'content',
      description: 'Publish date shown on the blog article.',
    }),
    defineField({
      name: 'readingTime',
      title: 'Reading Time (min)',
      type: 'number',
      group: 'content',
      description: 'Auto-set on .docx upload or enter manually.',
      validation: (Rule) => Rule.min(1).max(120).integer(),
    }),
    defineField({
      name: 'showShareLinks',
      title: 'Show share links',
      type: 'boolean',
      group: 'content',
      initialValue: true,
    }),
    // SEO & AEO fields
    defineField({
      name: 'metaTitle',
      title: 'SEO Title',
      type: 'string',
      group: ['content', 'seo'],
      description: fieldAi.metaTitle.description,
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 2,
      group: ['content', 'seo'],
      description: fieldAi.metaDescription.description,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'focusKeyword',
      title: 'Focus Keyword',
      type: 'string',
      group: ['content', 'seo'],
      description: 'Primary keyword this post targets (paste multiple separated by commas or newlines to auto-split into Secondary Keywords)',
      components: {
        input: FocusKeywordInput,
      },
    }),
    defineField({
      name: 'secondaryKeywords',
      title: 'Secondary Keywords',
      type: 'array',
      of: [{type: 'string'}],
      group: ['content', 'seo'],
      options: {layout: 'tags'},
      description: 'Paste comma-, semicolon-, or newline-separated keywords to add each tag individually',
      components: {
        input: SecondaryKeywordsInput,
      },
    }),
    defineField({
      name: 'faqSchema',
      title: 'FAQ Schema (AEO)',
      type: 'array',
      group: ['content', 'seo'],
      description: 'Add FAQ pairs to generate JSON-LD FAQ schema and display FAQs on the article.',
      components: {
        input: InlineFaqArrayInput,
      },
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'question', type: 'string', title: 'Question', validation: (Rule) => Rule.required()}),
            defineField({name: 'answer', type: 'text', title: 'Answer', description: fieldAi.faqAnswer.description, validation: (Rule) => Rule.required()}),
          ],
          preview: {
            select: {title: 'question'},
          },
        }),
      ],
    }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      group: ['content', 'seo'],
      description: 'Image used when shared on social media (1200×630px recommended)',
      options: {hotspot: true},
    }),
    defineField({
      name: 'pillarCta',
      title: 'Main Service (Pillar Page Button)',
      type: 'object',
      group: ['content', 'seo'],
      fieldset: 'pillarSubpageCtaSet',
      options: {collapsible: true, collapsed: false},
      description:
        'Optional CTA button linking back to the main pillar service page.',
      fields: [
        defineField({
          name: 'buttonText',
          title: 'Label Name',
          type: 'string',
          description: 'Text displayed on the pillar button, e.g. "AI Development Services"',
        }),
        defineField({
          name: 'url',
          title: 'Link',
          type: 'string',
          components: {
            input: ServiceUrlInput,
          },
          description: 'Target path or URL, e.g. /services/ai-development-services',
        }),
        defineField({
          name: 'subtitle',
          title: 'Short Description (Optional)',
          type: 'string',
          description: 'Short caption below the button label (auto-generated from the topic if blank).',
        }),
      ],
    }),
    defineField({
      name: 'subpageCta',
      title: 'Related Sub-service (Subpage Button)',
      type: 'object',
      group: ['content', 'seo'],
      fieldset: 'pillarSubpageCtaSet',
      options: {collapsible: true, collapsed: false},
      description:
        'Optional link button to a related sub-service page. Leave either field empty to keep the subpage button hidden.',
      fields: [
        defineField({
          name: 'buttonText',
          title: 'Label Name',
          type: 'string',
          description: 'Text displayed on the subpage button, e.g. "AI Agents Development"',
        }),
        defineField({
          name: 'url',
          title: 'Link',
          type: 'string',
          components: {
            input: ServiceUrlInput,
          },
          description: 'Target path or URL, e.g. /services/ai-agents-development',
        }),
        defineField({
          name: 'subtitle',
          title: 'Short Description (Optional)',
          type: 'string',
          description: 'Short caption below the button label (auto-generated from the topic if blank).',
        }),
      ],
    }),
    defineField({
      name: 'bottomCta',
      title: 'Bottom CTA Banner (Optional)',
      type: 'object',
      group: ['content', 'seo'],
      options: {collapsible: true, collapsed: true},
      description: 'Override the full-width bottom dark navy banner (auto-generated from post topic & pillar link if blank).',
      fields: [
        defineField({name: 'headline', title: 'Headline', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
        defineField({name: 'buttonText', title: 'Button Label', type: 'string'}),
        defineField({name: 'url', title: 'Button Link', type: 'string'}),
      ],
    }),
    createSeoPreviewPanelField('seo'),
    createEditorProgressPanelField('publish'),
    createContentScorePanelField('publish'),
    createFaqAeoPanelField('publish'),
    defineField({
      ...scheduledPublishAtField,
      group: 'content',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
    },
    prepare(selection) {
      return {...selection, subtitle: 'Blog Post'}
    },
  },
})
