import { defineField, defineType, defineArrayMember } from 'sanity'
import {
  getCaseStudyCategoryStudioList,
  isCaseStudyCategory,
} from '@/app/case-studies/categoryConfig'
import { CaseIcon } from '@sanity/icons'
import { aiAssistExclude } from '@/cms/lib/studio/blockContentOptions'
import { fieldAi } from '@/cms/lib/studio/fieldAiOptions'
import { createSeoPreviewPanelField, createEditorProgressPanelField, createFaqAeoPanelField, createContentScorePanelField } from '@/cms/lib/studio/documentHelpers'
import { scheduledPublishAtField } from '@/cms/lib/studio/scheduledPublishField'
import { reviewStatusField } from '@/cms/lib/studio/reviewStatusField'
import { visibilityField } from '@/cms/lib/studio/visibilityField'
import {
  effectiveCaseStudyCategory,
  type CaseStudyLegacyDoc,
} from '@/cms/lib/studio/caseStudyLegacy'

import CaseStudySetupInput from '@/cms/studio/inputs/CaseStudySetupInput'
import CaseStudyDocImportInput from '@/cms/studio/inputs/CaseStudyDocImportInput'
import BulkGalleryUploadInput from '@/cms/studio/inputs/BulkGalleryUploadInput'
import BulkArchitectureInput from '@/cms/studio/inputs/BulkArchitectureInput'
import BulkTagsInput from '@/cms/studio/inputs/BulkTagsInput'
import InlineFaqArrayInput from '@/cms/studio/inputs/InlineFaqEditor'
import ServiceUrlInput from '@/cms/studio/inputs/ServiceUrlInput'

const cardItemFields = [
    defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'description',
        title: 'Description',
        type: 'text',
        rows: 3,
        validation: (Rule) => Rule.required(),
    }),
]

const beforeAfterFields = [
    defineField({ name: 'metric', type: 'string', title: 'Metric', validation: (Rule) => Rule.required() }),
    defineField({ name: 'before', type: 'string', title: 'Before', validation: (Rule) => Rule.required() }),
    defineField({ name: 'after', type: 'string', title: 'After', validation: (Rule) => Rule.required() }),
]



export const caseStudyType = defineType({
    name: 'caseStudy',
    title: 'Case Study',
    type: 'document',
    icon: CaseIcon,
    groups: [
        { name: 'story', title: 'Story', default: true },
        { name: 'client', title: 'Client' },
        { name: 'sections', title: 'Page sections' },
        { name: 'media', title: 'Media' },
        { name: 'publish', title: 'Publish & SEO' },
    ],
    fieldsets: [
        { name: 'identity', title: 'Title', options: { collapsible: false } },
        { name: 'narrative', title: 'Story sections', options: { collapsible: false } },
        { name: 'layout', title: 'Page layout', options: { collapsible: true, collapsed: true } },
        { name: 'snapshot', title: 'Project snapshot', options: { collapsible: true, collapsed: false } },
        { name: 'engagement', title: 'Engagement details', options: { collapsible: true, collapsed: true } },
        { name: 'stats', title: 'Metrics & highlights', options: { collapsible: true, collapsed: false } },
        { name: 'cards', title: 'Cards & lists', options: { collapsible: true, collapsed: true } },
        { name: 'testimonialSet', title: 'Testimonial', options: { collapsible: true, collapsed: true } },
        { name: 'ctaSet', title: 'Call to action', options: { collapsible: true, collapsed: true } },
        { name: 'faqSet', title: 'FAQs', options: { collapsible: true, collapsed: true } },
        { name: 'heroMedia', title: 'Cover & hero', options: { collapsible: true, collapsed: false } },
        { name: 'pdfSet', title: 'Downloadable Case Study PDF', options: { collapsible: false } },
        { name: 'gallerySet', title: 'Visuals Gallery (1, 2, 3...)', options: { collapsible: true, collapsed: false } },
        { name: 'statusSet', title: 'Status', options: { collapsible: false } },
        { name: 'faqAeoSet', title: 'FAQ (required for publish)', options: { collapsible: false } },
        { name: 'listingSet', title: 'Listing & featured', options: { collapsible: true, collapsed: true } },
        { name: 'seoSet', title: 'SEO', options: { collapsible: true, collapsed: true } },
    ],
    fields: [
        defineField({
            name: 'importDocumentHelper',
            title: 'Import Word (.docx) or PDF (.pdf)',
            type: 'string',
            group: 'story',
            fieldset: 'identity',
            readOnly: true,
            components: {
                input: CaseStudyDocImportInput,
            },
        }),
        defineField({
            name: 'category',
            title: 'Story setup',
            type: 'string',
            group: 'story',
            fieldset: 'identity',
            description:
              'Service category (where on the site) and page format (how it renders). One create template for all stories.',
            options: {
                list: getCaseStudyCategoryStudioList(),
            },
            components: {
                input: CaseStudySetupInput,
            },
            validation: (Rule) =>
                Rule.custom((value, context) => {
                    const doc = context.document as CaseStudyLegacyDoc | undefined
                    const status = (doc as { status?: string } | undefined)?.status
                    if (status === 'archived') return true
                    if (value && isCaseStudyCategory(value)) return true
                    if (effectiveCaseStudyCategory(doc)) return true
                    return 'Pick a service category so this story appears on the correct category page'
                }),
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            group: 'story',
            fieldset: 'identity',
            validation: (Rule) => Rule.required().min(10).max(120),
        }),
        defineField({
            name: 'heroTitleHighlight',
            title: 'Hero Title Accent Phrase (optional)',
            type: 'string',
            group: 'story',
            fieldset: 'identity',
            description: 'Words inside the Title to highlight in warm italic orange (e.g. "Transportation Management Systems").',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            group: 'story',
            fieldset: 'identity',
            options: { source: 'title', maxLength: 96, ...aiAssistExclude },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3,
            group: 'story',
            fieldset: 'narrative',
            description: fieldAi.excerpt.description,
            validation: (Rule) => Rule.max(300),
        }),
        defineField({
            name: 'challengeContent',
            title: 'The Challenge',
            type: 'storyBlockContent',
            group: 'story',
            fieldset: 'narrative',
            description: fieldAi.challengeContent.description,
            validation: (Rule) => Rule.required().error('Challenge narrative is required.'),
        }),
        defineField({
            name: 'approachContent',
            title: 'Our Approach',
            type: 'storyBlockContent',
            group: 'story',
            fieldset: 'narrative',
            description: fieldAi.approachContent.description,
            validation: (Rule) => Rule.required().error('Approach narrative is required.'),
        }),
        defineField({
            name: 'outcomeContent',
            title: 'The Outcome (hidden — unused in current layout)',
            type: 'storyBlockContent',
            group: 'story',
            fieldset: 'narrative',
            hidden: true,
        }),
        defineField({
            name: 'body',
            title: 'Additional sections (optional)',
            type: 'blockContent',
            group: 'story',
            fieldset: 'narrative',
            hidden: true,
        }),

        defineField({
            name: 'highlights',
            title: 'Hero Key Highlights (max 3)',
            description:
                '3-column dark Key Highlights strip below the hero. Use Value/Title (e.g. "AI-Powered Test Design" or "75%") + Label (e.g. "Generate test cases using AI").',
            type: 'array',
            group: 'sections',
            fieldset: 'stats',
            validation: (Rule) => Rule.max(3),
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'highlight',
                    fields: [
                        defineField({
                            name: 'value',
                            title: 'Title or Stat Value',
                            type: 'string',
                            description: 'e.g. "AI-Powered Test Design" or "75%"',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'label',
                            title: 'Subtitle / Label',
                            type: 'string',
                            description: 'e.g. "Generate test cases using AI" or "Reduction in manual effort"',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'icon',
                            title: 'Icon (optional)',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Code / AI', value: 'code' },
                                    { title: 'Layers / Workflow', value: 'layers' },
                                    { title: 'Settings / Automation', value: 'settings' },
                                    { title: 'Trending Down / Speed', value: 'trending-down' },
                                    { title: 'Clock / Time', value: 'clock' },
                                    { title: 'Users / Adoption', value: 'users' },
                                    { title: 'Shield / Security', value: 'shield' },
                                    { title: 'Zap / Performance', value: 'zap' },
                                ],
                            },
                        }),
                    ],
                    preview: { select: { title: 'value', subtitle: 'label' } },
                }),
            ],
        }),
        defineField({
            name: 'pullQuoteImage',
            title: 'Pull-Quote / Highlight Image',
            description: 'Optional inline highlight image rendered between body sections.',
            type: 'image',
            group: 'media',
            fieldset: 'heroMedia',
            hidden: true,
            options: { hotspot: true },
            fields: [
                defineField({ name: 'alt', type: 'string', title: 'Alt Text' }),
                defineField({ name: 'caption', type: 'string', title: 'Caption' }),
            ],
        }),
        defineField({
            ...visibilityField,
            group: 'publish',
            fieldset: 'statusSet',
        }),
        defineField({
            name: 'status',
            title: 'Status (legacy)',
            type: 'string',
            group: 'publish',
            fieldset: 'statusSet',
            hidden: true,
            readOnly: true,
            description: 'Synced from Website visibility on publish. Prefer the visibility field.',
            options: {
                list: [
                    { title: 'Published', value: 'published' },
                    { title: 'Draft', value: 'draft' },
                    { title: 'Archived', value: 'archived' },
                ],
                layout: 'radio',
                ...aiAssistExclude,
            },
            initialValue: 'published',
        }),
        defineField({
            ...reviewStatusField,
            group: 'publish',
            fieldset: 'statusSet',
        }),
        createEditorProgressPanelField('publish'),
        createContentScorePanelField('publish'),
        createFaqAeoPanelField('publish'),
        defineField({
            ...scheduledPublishAtField,
            group: 'publish',
            fieldset: 'statusSet',
        }),
        defineField({
            name: 'faqSchema',
            title: 'FAQ pairs',
            type: 'array',
            group: 'publish',
            fieldset: 'faqAeoSet',
            description:
              'Question-and-answer pairs for search and AI answers. Supports bulk Q&A paste.',
            components: {
                input: InlineFaqArrayInput,
            },
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'caseStudyFaqSchema',
                    fields: [
                        defineField({
                            name: 'question',
                            type: 'string',
                            title: 'Question',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'answer',
                            type: 'text',
                            title: 'Answer',
                            rows: 3,
                            description: fieldAi.faqAnswer.description,
                            validation: (Rule) => Rule.required(),
                        }),
                    ],
                    preview: { select: { title: 'question' } },
                }),
            ],
        }),
        defineField({
            name: 'industry',
            title: 'Industry',
            type: 'string',
            group: 'story',
            fieldset: 'identity',
            description: 'E.g. Healthcare, Finance, Retail, Education',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'useCase',
            title: 'Use Case',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
        }),
        defineField({
            name: 'companySize',
            title: 'Company Size',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
            options: {
                list: [
                    { title: 'Startup', value: 'startup' },
                    { title: 'Mid-market', value: 'mid-market' },
                    { title: 'Enterprise', value: 'enterprise' },
                ],
            },
        }),

        defineField({
            name: 'clientDetails',
            title: 'Client Details',
            type: 'text',
            rows: 4,
            group: 'client',
            fieldset: 'snapshot',
            description: 'Brief details about the client enterprise. If left empty, a default fallback text will be shown.',
        }),
        defineField({
            name: 'employees',
            title: 'Company Employees',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            hidden: true,
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            hidden: true,
        }),
        defineField({
            name: 'region',
            title: 'Region',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            description: 'Geographic scope or scale of operation, e.g. "North America & EMEA", "40+ Countries", or "Global" — shown in case study snapshot bars and grids.',
        }),
        defineField({
            name: 'scaleOfOperation',
            title: 'Scale of Operation',
            type: 'text',
            rows: 2,
            group: 'client',
            fieldset: 'snapshot',
            hidden: true,
        }),
        defineField({
            name: 'projectDuration',
            title: 'Project Duration',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
        }),
        defineField({
            name: 'teamSize',
            title: 'Team Size',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
        }),
        defineField({
            name: 'mainImage',
            title: 'Cover Image',
            type: 'image',
            group: 'media',
            fieldset: 'heroMedia',
            validation: (Rule) => Rule.required().error('Cover Image is required.'),
            options: { 
                hotspot: true,
                aiAssist: {
                    imageInstructionField: 'heroImagePrompt',
                },
            },
            fields: [
                defineField({
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative text',
                    description:
                      'Required for accessibility and SEO — describe what’s in the image (e.g. "Acme Corp dashboard after Power Platform rollout").',
                    validation: (Rule) =>
                        Rule.custom((alt, context) => {
                            const image = context.parent as { asset?: { _ref?: string } } | undefined
                            if (!image?.asset?._ref) return true
                            return alt?.trim()
                                ? true
                                : 'Required when a cover image is uploaded'
                        }),
                }),
            ],
        }),
        defineField({
            name: 'heroImagePrompt',
            title: 'Hero Image AI Prompt',
            type: 'text',
            rows: 3,
            group: 'media',
            fieldset: 'heroMedia',
            description: 'Describe the hero image you want AI to generate. Leave empty to use the title and category as context.',
            hidden: ({document}) => !!(document as { mainImage?: { asset?: unknown } } | undefined)?.mainImage?.asset,
        }),
        defineField({
            name: 'mainImageUrl',
            title: 'Cover Image URL (external)',
            type: 'url',
            group: 'media',
            fieldset: 'heroMedia',
            hidden: true,
        }),
        defineField({
            name: 'clientLogo',
            title: 'Client Logo',
            type: 'image',
            group: 'media',
            fieldset: 'heroMedia',
            hidden: true,
            options: { hotspot: true },
        }),
        defineField({
            name: 'heroImage',
            title: 'Hero Image',
            type: 'image',
            group: 'media',
            fieldset: 'heroMedia',
            hidden: true,
            options: { hotspot: true },
        }),
        defineField({
            name: 'accentColor',
            title: 'Accent Color',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
            initialValue: '#FF7A2F',
        }),
        defineField({
            name: 'storyType',
            title: 'Story Archetype (legacy)',
            type: 'string',
            group: 'story',
            fieldset: 'layout',
            hidden: true,
            initialValue: 'standard',
        }),
        defineField({
            name: 'heroLayout',
            title: 'Hero Layout (legacy)',
            type: 'string',
            group: 'story',
            fieldset: 'layout',
            hidden: true,
            initialValue: 'centered',
        }),
        defineField({
            name: 'detailLayout',
            title: 'Page layout',
            type: 'string',
            group: 'story',
            description: 'Managed in Story setup above. Hidden here to avoid duplicate pickers.',
            hidden: () => true,
        }),
        defineField({
            name: 'projectType',
            title: 'Project Type',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            description: 'Shown in the Client Overview bar, e.g. "QA Automation" or "Power Platform Modernization".',
        }),
        defineField({
            name: 'engagementType',
            title: 'Engagement Model',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            hidden: true,
        }),
        defineField({
            name: 'endUsers',
            title: 'End Users',
            type: 'string',
            group: 'client',
            fieldset: 'snapshot',
            hidden: true,
        }),
        defineField({
            name: 'videoUrl',
            title: 'Hero Video URL',
            type: 'url',
            group: 'media',
            fieldset: 'gallerySet',
            hidden: true,
        }),
        defineField({
            name: 'challengeCards',
            title: 'Challenge Highlight Cards (optional, max 4)',
            description:
                'Up to 4 structured challenge cards displayed beside The Challenge narrative.',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            validation: (Rule) => Rule.max(4),
            of: [defineArrayMember({ type: 'object', name: 'challengeCard', fields: cardItemFields })],
        }),
        defineField({
            name: 'solutionArchitecture',
            title: 'Solution Architecture Nodes (simple list)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(6),
            of: [defineArrayMember({ type: 'object', name: 'solutionNode', fields: cardItemFields })],
        }),
        defineField({
            name: 'architectureDiagram',
            title: 'Solution Architecture Diagram (Inputs → Hub → Outputs)',
            type: 'object',
            group: 'sections',
            fieldset: 'cards',
            description: 'Powers the interactive Solution Architecture diagram card (inputs, central automation hub + steps, and outputs).',
            components: {
                input: BulkArchitectureInput,
            },
            fields: [
                defineField({
                    name: 'diagramImage',
                    title: 'Custom Architecture Image (optional override)',
                    type: 'image',
                    options: { hotspot: true },
                    fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })],
                }),
                defineField({
                    name: 'inputs',
                    title: 'Left Input Nodes (max 3)',
                    type: 'array',
                    validation: (Rule) => Rule.max(3),
                    of: [
                        defineArrayMember({
                            type: 'object',
                            fields: [
                                defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
                                defineField({ name: 'subtitle', type: 'string', title: 'Subtitle' }),
                            ],
                        }),
                    ],
                }),
                defineField({
                    name: 'hubTitle',
                    title: 'Center Hub Title',
                    type: 'string',
                    description: 'e.g. "AI-Assisted Test Automation"',
                }),
                defineField({
                    name: 'hubSteps',
                    title: 'Center Hub Steps (max 5)',
                    type: 'array',
                    validation: (Rule) => Rule.max(5),
                    of: [{ type: 'string' }],
                }),
                defineField({
                    name: 'outputs',
                    title: 'Right Output Nodes (max 3)',
                    type: 'array',
                    validation: (Rule) => Rule.max(3),
                    of: [
                        defineArrayMember({
                            type: 'object',
                            fields: [
                                defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
                                defineField({ name: 'subtitle', type: 'string', title: 'Subtitle' }),
                            ],
                        }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'deliverables',
            title: 'Deliverables',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(6),
            of: [defineArrayMember({ type: 'object', name: 'deliverable', fields: cardItemFields })],
        }),
        defineField({
            name: 'myRole',
            title: 'My Role',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            hidden: true,
        }),
        defineField({
            name: 'servicesProvided',
            title: 'Services Provided',
            type: 'string',
            group: 'client',
            fieldset: 'engagement',
            description: 'Comma-separated services for hero metadata, e.g. "Product Design, Web Development".',
        }),
        defineField({
            name: 'solutionSummary',
            title: 'Solution Summary',
            type: 'text',
            rows: 3,
            group: 'sections',
            fieldset: 'cards',
            description: 'Intro paragraph for The Solution section.',
        }),
        defineField({
            name: 'solutionFeatures',
            title: 'Solution Highlights (checklist)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            of: [{ type: 'string' }],
            validation: (Rule) => Rule.max(8),
            description: 'Orange-checked bullet items displayed in The Solution section.',
        }),
        defineField({
            name: 'approachSteps',
            title: 'Implementation Approach Steps (max 5)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(5),
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'approachStep',
                    fields: [
                        defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'description', type: 'text', title: 'Description', rows: 2 }),
                    ],
                    preview: { select: { title: 'title', subtitle: 'description' } },
                }),
            ],
        }),
        defineField({
            name: 'workflowsHeading',
            title: 'Workflows Section Heading',
            type: 'string',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
        }),
        defineField({
            name: 'workflowsSummary',
            title: 'Workflows Section Intro',
            type: 'text',
            rows: 2,
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
        }),
        defineField({
            name: 'workflows',
            title: 'Workflow Cards (3 visual cards)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(4),
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'workflowItem',
                    fields: [
                        defineField({ name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'description', type: 'text', title: 'Description', rows: 2 }),
                        defineField({ name: 'image', type: 'image', title: 'Workflow Image', options: { hotspot: true } }),
                    ],
                    preview: { select: { title: 'title', subtitle: 'description', media: 'image' } },
                }),
            ],
        }),
        defineField({
            name: 'techStackSummary',
            title: 'Technology Stack Intro',
            type: 'string',
            group: 'sections',
            fieldset: 'cards',
            description: 'Short subtitle above the Technology Stack grid.',
        }),
        defineField({
            name: 'techStackItems',
            title: 'Technology Stack Cards (Name + Role)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(12),
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'techStackItem',
                    fields: [
                        defineField({ name: 'name', type: 'string', title: 'Technology Name', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'role', type: 'string', title: 'Role / Purpose', description: 'e.g. "AI test generation and analysis"' }),
                    ],
                    preview: { select: { title: 'name', subtitle: 'role' } },
                }),
            ],
        }),
        defineField({
            name: 'businessImpactSummary',
            title: 'Business Impact Intro',
            type: 'string',
            group: 'sections',
            fieldset: 'stats',
            hidden: true,
        }),
        defineField({
            name: 'roadmapHeading',
            title: 'Roadmap Heading',
            type: 'string',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
        }),
        defineField({
            name: 'roadmapSummary',
            title: 'Roadmap Intro',
            type: 'string',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
        }),
        defineField({
            name: 'roadmapPhases',
            title: 'Implementation Roadmap Phases (timeline)',
            type: 'array',
            group: 'sections',
            fieldset: 'cards',
            hidden: true,
            validation: (Rule) => Rule.max(6),
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'roadmapPhase',
                    fields: [
                        defineField({ name: 'timeframe', type: 'string', title: 'Timeframe', description: 'e.g. "Week 1–2"', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'title', type: 'string', title: 'Phase Title', description: 'e.g. "Discovery & Planning"', validation: (Rule) => Rule.required() }),
                    ],
                    preview: { select: { title: 'timeframe', subtitle: 'title' } },
                }),
            ],
        }),
        defineField({
            name: 'beforeAfter',
            title: 'Before / After Rows',
            type: 'array',
            group: 'sections',
            hidden: true,
            fieldset: 'stats',
            of: [defineArrayMember({ type: 'object', name: 'beforeAfterRow', fields: beforeAfterFields })],
        }),
        defineField({
            name: 'ctaHeadline',
            title: 'Final CTA Headline',
            type: 'string',
            group: 'sections',
            fieldset: 'ctaSet',
        }),
        defineField({
            name: 'ctaSubtext',
            title: 'Final CTA Subtext',
            type: 'text',
            rows: 2,
            group: 'sections',
            fieldset: 'ctaSet',
        }),
        defineField({
            name: 'ctaButtonText',
            title: 'Final CTA Button Text',
            type: 'string',
            group: 'sections',
            fieldset: 'ctaSet',
        }),
        defineField({
            name: 'relatedServicePrefix',
            title: 'Sidebar Related Service Prefix',
            type: 'string',
            group: 'sections',
            fieldset: 'ctaSet',
            initialValue: 'Explore',
            options: {
                list: [
                    { title: 'Explore ...', value: 'Explore' },
                    { title: 'Discover ...', value: 'Discover' },
                ],
                layout: 'radio',
            },
            description: 'Word prepended automatically before your Related Service label in the left sidebar button.',
        }),
        defineField({
            name: 'relatedServiceTitle',
            title: 'Sidebar Related Service Title',
            type: 'string',
            group: 'sections',
            fieldset: 'ctaSet',
            description: 'Manual service name for the left sidebar button (e.g. "Power Apps Development Services"). Leave blank to auto-match.',
        }),
        defineField({
            name: 'relatedServiceUrl',
            title: 'Sidebar Related Service URL',
            type: 'string',
            components: {
                input: ServiceUrlInput,
            },
            group: 'sections',
            fieldset: 'ctaSet',
            description: 'Destination URL for the left sidebar button (e.g. /services/power-apps-developers). Leave blank to auto-match.',
        }),
        defineField({
            name: 'faqs',
            title: 'FAQs (legacy duplicate)',
            type: 'array',
            group: 'sections',
            fieldset: 'faqSet',
            hidden: true,
            components: {
                input: InlineFaqArrayInput,
            },
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'caseStudyFaq',
                    fields: [
                        defineField({ name: 'question', type: 'string', title: 'Question', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'answer', type: 'text', title: 'Answer', rows: 3, validation: (Rule) => Rule.required() }),
                    ],
                    preview: { select: { title: 'question' } },
                }),
            ],
        }),
        defineField({
            name: 'heroHeadline',
            title: 'Hero Headline',
            type: 'string',
            group: 'publish',
            fieldset: 'listingSet',
            hidden: true,
        }),
        defineField({
            name: 'heroEyebrow',
            title: 'Hero Eyebrow',
            type: 'string',
            group: 'publish',
            fieldset: 'listingSet',
            hidden: true,
        }),
        defineField({
            name: 'featured',
            title: 'Featured (Legacy)',
            type: 'boolean',
            group: 'publish',
            description: 'Show in featured case study lists',
            initialValue: false,
            options: aiAssistExclude,
            hidden: true,
        }),
        defineField({
            name: 'featuredRank',
            title: 'Featured Rank',
            type: 'number',
            group: 'publish',
            fieldset: 'listingSet',
            description: '0 = not featured. 1 = hero banner, 2-3 = secondary featured.',
            initialValue: 0,
        }),
        defineField({
            name: 'relatedSlugs',
            title: 'Related Case Study Slugs',
            type: 'array',
            group: 'publish',
            fieldset: 'listingSet',
            hidden: true,
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'keyResults',
            title: 'Listing Card Stats (max 3)',
            type: 'array',
            group: 'sections',
            fieldset: 'stats',
            hidden: true,
            of: [defineArrayMember({
                type: 'object',
                fields: [
                    defineField({ name: 'value', type: 'string', title: 'Value', description: 'e.g., 50% or $2M' }),
                    defineField({ name: 'label', type: 'string', title: 'Label', description: 'e.g., faster booking or cost saved' }),
                    defineField({ name: 'description', type: 'string', title: 'Short Description' }),
                ],
            })],
            validation: (Rule) => Rule.max(3),
        }),
        defineField({
            name: 'technologies',
            title: 'Technologies Used',
            type: 'array',
            components: {
                input: BulkTagsInput,
            },
            of: [{ type: 'string' }],
            group: 'client',
            fieldset: 'engagement',
            options: { layout: 'tags' },
        }),
        defineField({
            name: 'publishedAt',
            title: 'Published At',
            type: 'datetime',
            group: 'publish',
            fieldset: 'statusSet',
            description: 'Displayed on the site when status is Published. Future dates are stored for editorial planning; automatic hide-until scheduling is not yet enabled on the site.',
        }),

        // Legacy story fields — kept for existing content, hidden from editors.
        defineField({
            name: 'challengeSummary',
            title: 'Challenge Summary (legacy)',
            type: 'text',
            rows: 4,
            hidden: () => true,
        }),
        defineField({
            name: 'challenge',
            title: 'The Challenge (legacy)',
            type: 'blockContent',
            hidden: () => true,
        }),
        defineField({
            name: 'approachSummary',
            title: 'Approach Summary (legacy)',
            type: 'text',
            rows: 4,
            hidden: () => true,
        }),
        defineField({
            name: 'approach',
            title: 'Our Approach (legacy)',
            type: 'blockContent',
            hidden: () => true,
        }),
        defineField({
            name: 'outcomeSummary',
            title: 'Outcome Summary (legacy)',
            type: 'text',
            rows: 4,
            hidden: () => true,
        }),
        defineField({
            name: 'outcome',
            title: 'The Outcome (legacy)',
            type: 'blockContent',
            hidden: () => true,
        }),

        // ───── METRICS & TESTIMONIAL ─────
        defineField({
            name: 'metrics',
            title: 'Key Metrics',
            type: 'array',
            group: 'sections',
            fieldset: 'stats',
            hidden: true,
            of: [
                defineArrayMember({
                    type: 'object',
                    fields: [
                        defineField({ name: 'label', type: 'string', title: 'Label', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'value', type: 'string', title: 'Value', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'description', type: 'string', title: 'Description (optional)' }),
                    ],
                    preview: {
                        select: { title: 'label', subtitle: 'value' },
                    },
                }),
            ],
        }),
        defineField({
            name: 'testimonial',
            title: 'Client Testimonial',
            type: 'object',
            group: 'sections',
            fieldset: 'testimonialSet',
            hidden: true,
            fields: [
                defineField({ name: 'quote', type: 'text', title: 'Quote' }),
                defineField({ name: 'name', type: 'string', title: 'Person Name' }),
                defineField({ name: 'role', type: 'string', title: 'Role / Title' }),
                defineField({ name: 'company', type: 'string', title: 'Company' }),
                defineField({ name: 'location', type: 'string', title: 'Location' }),
                defineField({ name: 'avatar', type: 'image', title: 'Avatar' }),
            ],
        }),


        defineField({
            name: 'gallery',
            title: 'Gallery',
            type: 'array',
            group: 'media',
            fieldset: 'gallerySet',
            description: 'Additional screenshots / visuals for the case study',
            components: {
                input: BulkGalleryUploadInput,
            },
            validation: (Rule) => Rule.required().min(1).error('Gallery must contain at least one image.'),
            of: [
                defineArrayMember({
                    type: 'image',
                    options: { hotspot: true },
                    fields: [
                        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
                        defineField({ name: 'caption', type: 'string', title: 'Caption' }),
                    ],
                }),
            ],
        }),

        defineField({
            name: 'galleryUrls',
            title: 'Gallery (external URLs)',
            type: 'array',
            group: 'media',
            fieldset: 'gallerySet',
            hidden: true,
            of: [
                defineArrayMember({
                    type: 'object',
                    fields: [
                        defineField({ name: 'url', type: 'url', title: 'Image URL', validation: (Rule) => Rule.required() }),
                        defineField({ name: 'alt', type: 'string', title: 'Alt text', validation: (Rule) => Rule.required().warning('Alt text required') }),
                        defineField({ name: 'caption', type: 'string', title: 'Caption' }),
                    ],
                    preview: { select: { title: 'caption', subtitle: 'url' } },
                }),
            ],
        }),
        defineField({
            name: 'pdfFile',
            title: 'Downloadable Case Study PDF',
            type: 'file',
            group: 'media',
            fieldset: 'pdfSet',
            options: { accept: 'application/pdf' },
            description: 'Upload a PDF here to automatically show the "Download PDF" button on the left sidebar (hidden if empty).',
        }),
        defineField({
            name: 'pdfUrl',
            title: 'Source PDF URL (external fallback)',
            type: 'string',
            group: 'media',
            fieldset: 'gallerySet',
            hidden: true,
        }),
        defineField({
            name: 'liveUrl',
            title: 'Live Project URL (optional)',
            type: 'url',
            group: 'media',
            fieldset: 'gallerySet',
            hidden: true,
        }),

        // ───── RELATED ─────
        defineField({
            name: 'relatedCaseStudies',
            title: 'Related Case Studies',
            type: 'array',
            group: 'publish',
            fieldset: 'listingSet',
            description: 'Up to 3 manually-curated related stories. If empty, the latest 3 other case studies are shown automatically.',
            validation: (Rule) => Rule.max(3),
            of: [
                defineArrayMember({
                    type: 'reference',
                    to: [{ type: 'caseStudy' }],
                }),
            ],
        }),

        // ───── SEO ─────
        defineField({
            name: 'ogImage',
            title: 'Open Graph Image',
            type: 'image',
            group: 'media',
            fieldset: 'seoSet',
            description: 'Social sharing image (1200×630 recommended). Falls back to cover image if empty.',
            options: { hotspot: true },
        }),
        defineField({
            name: 'metaTitle',
            title: 'Meta Title',
            type: 'string',
            group: 'publish',
            fieldset: 'seoSet',
            description: fieldAi.metaTitle.description,
            validation: (Rule) => Rule.max(60),
        }),
        defineField({
            name: 'metaDescription',
            title: 'Meta Description',
            type: 'text',
            rows: 2,
            group: 'publish',
            fieldset: 'seoSet',
            description: fieldAi.metaDescription.description,
            validation: (Rule) => Rule.max(160),
        }),
        createSeoPreviewPanelField('publish'),
    ],
    preview: {
        select: {
            title: 'title',
            client: 'client',
            industry: 'industry',
            category: 'category',
            media: 'mainImage',
        },
        prepare({ title, client, industry, category, media }) {
            const categoryLabel = category
                ? getCaseStudyCategoryStudioList().find((item) => item.value === category)?.title
                : undefined
            const parts = [client || 'No client', categoryLabel || industry || 'No category'].filter(Boolean)
            return {
                title,
                subtitle: parts.join(' · '),
                media,
            }
        },
    },
})
