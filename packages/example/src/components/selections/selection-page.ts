import { HighlightedCodeBlock } from '../highlighted-code-block';
import m from 'mithril';
import mountainsImage from '../../assets/search-select-mountains.svg';
import seaImage from '../../assets/search-select-sea.svg';
import {
  Select,
  Options,
  InputCheckbox,
  Switch,
  RadioButtons,
  Dropdown,
  SearchSelect,
  NumberInput,
  TextInput,
  LikertScale,
} from 'mithril-materialized';

const longSelectOptions = [
  { id: 'movies', label: 'Watching movies' },
  { id: 'out', label: 'Going out' },
  { id: 'reading', label: 'Reading' },
  { id: 'cycling', label: 'Cycling' },
  { id: 'cooking', label: 'Cooking' },
  { id: 'gardening', label: 'Gardening' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'music', label: 'Listening to music' },
  { id: 'painting', label: 'Painting' },
  { id: 'photography', label: 'Photography' },
  { id: 'running', label: 'Running' },
  { id: 'swimming', label: 'Swimming' },
  { id: 'travel', label: 'Travelling' },
  { id: 'writing', label: 'Writing' },
  { id: 'yoga', label: 'Yoga' },
];

const remoteHobbyOptions = [
  { id: 0, label: 'Watching movies' },
  { id: 1, label: 'Going out' },
  { id: 2, label: 'Reading' },
  { id: 3, label: 'Cycling' },
  { id: 4, label: 'Horse riding' },
  { id: 5, label: 'Cooking' },
  { id: 6, label: 'Gardening' },
  { id: 7, label: 'Gaming' },
  { id: 8, label: 'Photography' },
  { id: 9, label: 'Running' },
];

const loadRemoteHobbies = async (query: string): Promise<{ id: number; label: string }[]> =>
  new Promise((resolve, reject) => {
    window.setTimeout(() => {
      const term = query.trim().toLowerCase();
      if (term.includes('error')) {
        reject(new Error('Simulated network error'));
        return;
      }
      const filtered = remoteHobbyOptions.filter((option) => option.label.toLowerCase().includes(term)).slice(0, 6);
      resolve(filtered);
    }, 250);
  });

export const SelectionPage = () => {
  const state = {
    ids: undefined as number | number[] | undefined,
    radioId: undefined as string | undefined,
    checkedId: undefined as string | string[] | undefined,
    checkedIds: [0, 2],
    singleScenarioIds: [] as string[],
    projectCheckedIds: [101, 102] as number[],
    asyncCheckedIds: [] as number[],
    checked: true,
    checkboxChecked: false,
    checkboxMixed: true,
    termsAccepted: false,
    // Likert Scale state
    happiness: 3,
    satisfaction: undefined as number | undefined,
    engagement: undefined as number | undefined,
    quality: undefined as number | undefined,
  };

  const onchange = (v: unknown) => alert(`Input changed. New value: ${v}`);

  return {
    view: () =>
      m('.col.s12', [
        m('h2.header', 'Selections'),

        m('h3.header[id=select]', 'Select'),
        m(
          '.row',
          m(Select<string>, {
            iconName: 'person',
            label: 'What is your favorite hobby?',
            // disabled: true,
            placeholder: 'Pick one', // Alternative to first option, is also the default
            isMandatory: true,
            checkedId: state.checkedId,
            options: longSelectOptions,
            onchange: (ids) => (state.checkedId = ids),
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(Select<string>, {
            // disabled: true, // Add disabled if you want to disable the select control
            iconName: 'person',
            label: 'What is your favorite hobby?',
            // placeholder: 'Pick one', // Alternative to first option
            isMandatory: true,
            checkedId: state.checkedId,
            options: [ // img property is optional
              { label: 'Pick one', disabled: true }, // IDs are optional: ID = label when missing
              { id: 'movies', img: "https://picsum.photos/320/240?random=1", label: 'Watching movies' },
              { id: 'out', img: "https://picsum.photos/320/240?random=2", label: 'Going out' },
            ],
            onchange: (ids) => (state.checkedId = ids),
          })`,
        }),

        m('h3.header', 'Select multiple'),
        m(
          '.row',
          m(Select<number>, {
            multiple: true,
            // iconName: 'person',
            placeholder: 'Make a choice...',
            label: 'What are your favorite hobbies?',
            classes: 'my-select-wrapper-classes',
            checkedId: state.checkedIds,
            onchange: (v) => {
              state.checkedIds = v;
              console.log(v);
            },
            options: [
              { id: 0, label: 'Watching movies' },
              { id: 1, label: 'Going out' },
              { id: 2, label: 'Reading' },
              { id: 3, label: 'Sex', disabled: true },
              { id: 4, label: 'Horse riding' },
            ],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(
            '.row',
            m(Select<number>, {
              multiple: true,
              placeholder: 'Make a choice...',
              label: 'What are your favorite hobbies?',
              classes: 'my-select-wrapper-classes',
              checkedId: state.checkedIds, // [0, 2]
              onchange: v => {
                state.checkedIds = v as number[];
                console.log(v);
              },
              options: [
                { id: 0, label: 'Watching movies' },
                { id: 1, label: 'Going out' },
                { id: 2, label: 'Reading' },
                { id: 3, label: 'Sex', disabled: true },
                { id: 4, label: 'Horse riding' },
              ],
            })
          )`,
        }),

        m('h3.header', 'Select multiple summary (outlined variant)'),
        m('p.caption', 'Shows a compact summary in the trigger: all selected, subset selected, or none selected.'),
        m(
          '.row',
          m(Select<number>, {
            multiple: true,
            iconName: 'folder',
            appearance: 'outlined',
            summaryMode: 'all-or-count',
            label: 'Projects',
            placeholder: 'Choose projects...',
            allSelectedLabel: 'All projects',
            noneSelectedLabel: 'No projects selected',
            countLabel: (selectedCount, totalCount) => `${selectedCount}/${totalCount} projects`,
            checkedId: state.projectCheckedIds,
            onchange: (ids) => {
              state.projectCheckedIds = ids;
            },
            options: [
              { id: 101, label: 'Military Documentation' },
              { id: 102, label: 'Downloads / Custom Chat Leiden' },
            ],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(Select<number>, {
            multiple: true,
            iconName: 'folder',
            appearance: 'outlined',
            summaryMode: 'all-or-count',
            label: 'Projects',
            placeholder: 'Choose projects...',
            allSelectedLabel: 'All projects',
            noneSelectedLabel: 'No projects selected',
            countLabel: (selectedCount, totalCount) => selectedCount + '/' + totalCount + ' projects',
            checkedId: state.projectCheckedIds,
            onchange: (ids) => {
              state.projectCheckedIds = ids;
            },
            options: [
              { id: 101, label: 'Military Documentation' },
              { id: 102, label: 'Downloads / Custom Chat Leiden' },
            ],
          })`,
        }),

        m('h3.header', 'Select option group'),
        m(
          '.row',
          m(Select<number>, {
            placeholder: 'Make a choice...',
            label: 'What are your favorite hobbies?',
            multiple: true,
            checkedId: state.checkedIds,
            onchange: (v) => {
              state.checkedIds = v;
              console.log(v);
            },
            options: [
              { id: 0, group: 'Indoors', label: 'Watching movies', img: 'https://picsum.photos/320/240?random=1' },
              { id: 2, group: 'Indoors', label: 'Reading', img: 'https://picsum.photos/320/240?random=2' },
              { id: 3, group: 'Indoors', label: 'Sex', disabled: true, img: 'https://picsum.photos/320/240?random=3' },
              { id: 1, group: 'Outdoors', label: 'Going out', img: 'https://picsum.photos/320/240?random=4' },
              { id: 4, group: 'Outdoors', label: 'Horse riding', img: 'https://picsum.photos/320/240?random=5' },
            ],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(
            '.row',
            m(Select<number>, {
              multiple: true,
              placeholder: 'Make a choice...',
              label: 'What are your favorite hobbies?',
              checkedId: state.checkedIds,
              onchange: v => {
                state.checkedIds = v;
                console.log(v);
              },
              options: [
                { id: 0, group: 'Indoors', label: 'Watching movies' },
                { id: 2, group: 'Indoors', label: 'Reading' },
                { id: 3, group: 'Indoors', label: 'Sex', disabled: true },
                { id: 1, group: 'Outdoors', label: 'Going out' },
                { id: 4, group: 'Outdoors', label: 'Horse riding' },
              ],
            })
          )`,
        }),

        m('h3.header', 'Select multiple with search'),
        m(
          '.row',
          m(SearchSelect<number>, {
            label: 'What are your favorite hobbies?',
            placeholder: 'Make a choice...',
            className: 'col s12',
            checkedId: state.checkedIds,
            onchange: (v) => {
              state.checkedIds = v;
              console.log(v);
            },
            options: [
              { id: 0, label: 'Watching movies' },
              { id: 1, label: 'Going out' },
              { id: 2, label: 'Reading' },
              { id: 3, label: 'Sex', disabled: true },
              { id: 4, label: 'Horse riding' },
            ],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(
            '.row',
            m(SearchSelect<number>, {
              label: 'What are your favorite hobbies?',
              placeholder: 'Make a choice...',
              className: 'col s12',
              checkedId: state.checkedIds,
              onchange: (v) => {
                state.checkedIds = v;
                console.log(v);
              },
              options: [
                { id: 0, label: 'Watching movies' },
                { id: 1, label: 'Going out' },
                { id: 2, label: 'Reading' },
                { id: 3, label: 'Sex', disabled: true },
                { id: 4, label: 'Horse riding' },
              ],
          })`,
        }),

        m('h3.header', 'Select with search and image previews'),
        m('p.caption', 'SVG thumbnails appear beside option names in the dropdown. Options without images remain text-only.'),
        m(
          '.row',
          m(SearchSelect<string>, {
            label: 'Choose a destination',
            placeholder: 'Search destinations...',
            className: 'col s12',
            maxSelectedOptions: 1,
            options: [
              { id: 'mountains', label: 'Mountains', img: mountainsImage },
              { id: 'sea', label: 'Sea', img: seaImage },
              { id: 'city', label: 'City' },
            ],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `import mountainsImage from '../../assets/search-select-mountains.svg';
import seaImage from '../../assets/search-select-sea.svg';

m(SearchSelect<string>, {
  label: 'Choose a destination',
  maxSelectedOptions: 1,
  options: [
    { id: 'mountains', label: 'Mountains', img: mountainsImage },
    { id: 'sea', label: 'Sea', img: seaImage },
    { id: 'city', label: 'City' },
  ],
})`,
        }),

        m('h3.header', 'Grouped searchable single select'),
        m('p.caption', 'Choose one scenario type from either group; selecting a new option replaces the current value.'),
        m(
          '.row',
          m(SearchSelect<string>, {
            label: 'Scenario type',
            multiple: false,
            checkedId: state.singleScenarioIds,
            options: [
              { id: 'mine-a', label: 'Community showcase', group: 'My scenario types' },
              { id: 'mine-b', label: 'Research prototype', group: 'My scenario types' },
              { id: 'starter-a', label: 'Starter kit', group: 'Starter kit' },
              { id: 'starter-b', label: 'Tutorial scenario', group: 'Starter kit' },
            ],
            onchange: (ids) => {
              state.singleScenarioIds = ids;
            },
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `m(SearchSelect<string>, {
  label: 'Scenario type',
  multiple: false,
  checkedId: state.singleScenarioIds,
  options: [
    { id: 'mine-a', label: 'Community showcase', group: 'My scenario types' },
    { id: 'mine-b', label: 'Research prototype', group: 'My scenario types' },
    { id: 'starter-a', label: 'Starter kit', group: 'Starter kit' },
    { id: 'starter-b', label: 'Tutorial scenario', group: 'Starter kit' },
  ],
  onchange: (ids) => {
    state.singleScenarioIds = ids;
  },
})`,
        }),

        m('h3.header', 'Select multiple with async search'),
        m('p.caption', 'Type to load remote options. Use "error" to simulate a failed request.'),
        m(
          '.row',
          m(SearchSelect<number>, {
            label: 'Which hobbies should we fetch remotely?',
            placeholder: 'Type to search remote options...',
            className: 'col s12',
            checkedId: state.asyncCheckedIds,
            loadOptions: loadRemoteHobbies,
            i18n: {
              loadingOptions: 'Loading remote options...',
              loadingError: 'Remote request failed',
              noOptionsFound: 'No remote matches found',
            },
            onchange: (v) => {
              state.asyncCheckedIds = v;
            },
            options: [],
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(SearchSelect<number>, {
            label: 'Which hobbies should we fetch remotely?',
            placeholder: 'Type to search remote options...',
            checkedId: state.asyncCheckedIds,
            loadOptions: async (query) => {
              // Replace this with your API call
              return fetchRemoteOptions(query);
            },
            i18n: {
              loadingOptions: 'Loading remote options...',
              loadingError: 'Remote request failed',
              noOptionsFound: 'No remote matches found',
            },
            onchange: (ids) => {
              state.asyncCheckedIds = ids;
            },
            options: [],
          })`,
        }),

        m('h3.header[id=options]', 'Options'),
        m('p', 'Checkboxes keep rich labels separate from the box. Mixed state and compact density are controlled independently.'),
        m('.row', [
          m(InputCheckbox, {
            label: m('strong', 'Select notifications'),
            description: 'Initially mixed. Activate to select all notifications.',
            name: 'notifications',
            checked: state.checkboxChecked,
            mixed: state.checkboxMixed,
            onchange: (checked: boolean) => {
              state.checkboxChecked = checked;
              state.checkboxMixed = false;
            },
          }),
          m(InputCheckbox, { label: 'Compact checkbox', compact: true }),
          m(InputCheckbox, { label: 'Disabled checkbox', checked: true, disabled: true }),
          m(InputCheckbox, {
            label: 'Accept the terms',
            name: 'terms',
            required: true,
            checked: state.termsAccepted,
            description: 'Required before submitting the form.',
            error: state.termsAccepted ? undefined : 'Please accept the terms.',
            onchange: (checked: boolean) => { state.termsAccepted = checked; },
          }),
        ]),
        m(HighlightedCodeBlock, {
          code: `m(InputCheckbox, {
  label: m('strong', 'Select notifications'),
  name: 'notifications',
  checked: state.checked,
  mixed: state.mixed,
  compact: true,
  onchange: checked => {
    state.checked = checked;
    state.mixed = false;
  },
})`,
        }),
        m(
          '.row',
          m(Options<string>, {
            label: 'What are your favorite hobbies?',
            checkboxClass: 'col s4',
            isMandatory: true,
            checkedId: state.checkedId,
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            onchange: (ids) => {
              // onchange(`Options ${ids.join()} are checked.`);
              state.checkedId = ids;
            },
          })
        ),
        m(
          '.row',
          m(Options<string>, {
            label: 'What are your favorite hobbies?',
            isMandatory: true,
            showSelectAll: true,
            checkedId: state.checkedId,
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            onchange: (ids) => {
              // onchange(`Options ${ids.join()} are checked.`);
              state.checkedId = ids;
            },
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(Options<string>, {
            inline: true, // next one is false
            label: 'What are your favorite hobbies?',
            isMandatory: true,
            checkedId: 'out',
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            onchange: ids => onchange(\`Options \${ids.join()} are checked.\`),
          })`,
        }),

        m('h3.header[id=radiobuttons]', 'RadioButtons'),
        m('p', 'Linked radio buttons: when you change one of them, the other changes too.'),
        m(
          '.row',
          m(RadioButtons<string>, {
            checkboxClass: 'col s3',
            label: 'What is your favorite hobby?',
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'reading', label: 'Reading' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            checkedId: state.radioId,
            onchange: (ids) => (state.radioId = ids),
          })
        ),
        m(
          '.row',
          m(RadioButtons<string>, {
            label: 'What is your favorite hobby? (vertical direction)',
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'reading', label: 'Reading' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            checkedId: state.radioId,
            onchange: (ids) => (state.radioId = ids),
            direction: 'vertical',
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(RadioButtons<string>, {
            checkboxClass: 'col s3', // align options horizontally
            label: 'What is your favorite hobby?',
            options: [
              { id: 'movies', label: 'Watching movies' },
              { id: 'out', label: 'Going out' },
              { id: 'reading', label: 'Reading' },
              { id: 'sex', label: 'Sex', disabled: true },
            ],
            checkedId: state.radioId,
            onchange: (id) => (state.radioId = id),
            // Either prop works:
            layout: 'horizontal',
            // direction: 'vertical',
          })`,
        }),
        // Likert Scale Examples
        m('h3.header[id=likert]', 'Likert Scale'),
        m(
          'p.caption',
          'Rating scales for survey questions with semantic anchors. Perfect for questionnaires and feedback forms.'
        ),

        // Basic usage
        m('h4', 'Basic Usage'),
        m('.row', [
          m('.col.s12.m6', [
            m('h5', 'Simple Scale'),
            m(LikertScale, {
              label: 'How happy are you?',
              min: 1,
              max: 5,
              value: state.happiness,
              onchange: (value: number) => {
                state.happiness = value;
              },
              startLabel: 'Very Unhappy',
              endLabel: 'Very Happy',
            }),
            m('p.grey-text', `Current selection: ${state.happiness || 'None'}`),
          ]),
          m('.col.s12.m6', [
            m('h5', 'Scale with Middle Label'),
            m(LikertScale, {
              label: 'How satisfied are you?',
              min: 1,
              max: 5,
              value: state.satisfaction,
              onchange: (value: number) => {
                state.satisfaction = value;
              },
              startLabel: 'Very Dissatisfied',
              middleLabel: 'Neutral',
              endLabel: 'Very Satisfied',
            }),
            m('p.grey-text', `Current selection: ${state.satisfaction || 'None'}`),
          ]),
        ]),

        m(HighlightedCodeBlock, {
          code: `// Basic Likert Scale
m(LikertScale, {
  label: 'How happy are you?',
  min: 1,
  max: 5,
  value: happiness,
  onchange: (value) => { happiness = value; },
  startLabel: 'Very Unhappy',
  endLabel: 'Very Happy',
})`,
        }),

        // Size and density variants
        m('h4', 'Size & Density Variants'),
        m('.row', [
          m('.col.s12.m4', [
            m('h6', 'Small & Compact'),
            m(LikertScale, {
              min: 1,
              max: 5,
              defaultValue: 3,
              size: 'small',
              density: 'compact',
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
          m('.col.s12.m4', [
            m('h6', 'Medium & Standard (Default)'),
            m(LikertScale, {
              min: 1,
              max: 5,
              defaultValue: 3,
              size: 'medium',
              density: 'standard',
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
          m('.col.s12.m4', [
            m('h6', 'Large & Comfortable'),
            m(LikertScale, {
              min: 1,
              max: 5,
              defaultValue: 3,
              size: 'large',
              density: 'comfortable',
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
        ]),

        // Tooltips
        m('h4', 'With Tooltips'),
        m('.row', [
          m('.col.s12', [
            m(LikertScale, {
              label: 'Rate the quality',
              min: 1,
              max: 5,
              value: state.quality,
              onchange: (value: number) => {
                state.quality = value;
              },
              showTooltips: true,
              tooltipLabels: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
              startLabel: 'Poor',
              endLabel: 'Excellent',
            }),
            m('p.grey-text', 'Hover over the radio buttons to see descriptive labels'),
          ]),
        ]),

        m(HighlightedCodeBlock, {
          code: `m(LikertScale, {
  label: 'Rate the quality',
  showTooltips: true,
  tooltipLabels: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
  startLabel: 'Poor',
  endLabel: 'Excellent',
})`,
        }),

        // Multi-question survey with alignment
        m('h4', 'Multi-Question Survey (Aligned)'),
        m(
          'p.caption',
          'When multiple questions use the same scale, alignLabels ensures consistent alignment for easy scanning.'
        ),
        m('.row', [
          m('.col.s12', [
            m('h5', 'Employee Satisfaction Survey'),
            m(LikertScale, {
              label: 'How happy are you at work?',
              alignLabels: true,
              min: 1,
              max: 5,
              value: state.happiness,
              onchange: (value: number) => {
                state.happiness = value;
              },
              startLabel: 'Unhappy',
              endLabel: 'Happy',
            }),
            m(LikertScale, {
              label: 'How satisfied are you with your role?',
              alignLabels: true,
              min: 1,
              max: 5,
              value: state.satisfaction,
              onchange: (value: number) => {
                state.satisfaction = value;
              },
              startLabel: 'Dissatisfied',
              endLabel: 'Satisfied',
            }),
            m(LikertScale, {
              label: 'How engaged do you feel?',
              alignLabels: true,
              min: 1,
              max: 5,
              value: state.engagement,
              onchange: (value: number) => {
                state.engagement = value;
              },
              startLabel: 'Disengaged',
              endLabel: 'Engaged',
            }),
          ]),
        ]),

        m(HighlightedCodeBlock, {
          code: `// Multi-question survey with aligned labels
m(LikertScale, {
  label: 'How happy are you at work?',
  alignLabels: true,  // Enables grid alignment
  min: 1,
  max: 5,
  value: happiness,
  onchange: (v) => { happiness = v; },
  startLabel: 'Unhappy',
  endLabel: 'Happy',
}),
m(LikertScale, {
  label: 'How satisfied are you with your role?',
  alignLabels: true,  // Aligns with other questions
  min: 1,
  max: 5,
  value: satisfaction,
  onchange: (v) => { satisfaction = v; },
  startLabel: 'Dissatisfied',
  endLabel: 'Satisfied',
})`,
        }),

        // Layout modes
        m('h4', 'Layout Modes'),
        m('.row', [
          m('.col.s12.m6', [
            m('h6', 'Horizontal (Desktop)'),
            m(LikertScale, {
              label: 'Rate this feature',
              layout: 'horizontal',
              min: 1,
              max: 5,
              defaultValue: 3,
              startLabel: 'Poor',
              endLabel: 'Great',
            }),
          ]),
          m('.col.s12.m6', [
            m('h6', 'Vertical (Mobile-friendly)'),
            m(LikertScale, {
              label: 'Rate this feature',
              layout: 'vertical',
              min: 1,
              max: 5,
              defaultValue: 3,
              startLabel: 'Poor',
              endLabel: 'Great',
            }),
          ]),
        ]),
        m('.row', [
          m('.col.s12', [
            m('h6', 'Responsive (Horizontal on desktop, vertical on mobile)'),
            m(LikertScale, {
              label: 'Rate this feature',
              layout: 'responsive',
              min: 1,
              max: 5,
              defaultValue: 3,
              startLabel: 'Poor',
              endLabel: 'Great',
            }),
            m('p.grey-text.text-darken-1', 'Resize your browser to see the layout change at 768px breakpoint'),
          ]),
        ]),

        // Different scales
        m('h4', 'Different Scale Ranges'),
        m('.row', [
          m('.col.s12', [
            m('h6', '1-7 Scale'),
            m(LikertScale, {
              label: 'How likely are you to recommend us?',
              min: 1,
              max: 7,
              defaultValue: 4,
              startLabel: 'Not at all likely',
              middleLabel: 'Neutral',
              endLabel: 'Extremely likely',
            }),
          ]),
          m('.col.s12', [
            m('h6', '0-10 Scale'),
            m(LikertScale, {
              label: 'Net Promoter Score',
              min: 0,
              max: 10,
              defaultValue: 5,
              startLabel: 'Detractor',
              middleLabel: 'Passive',
              endLabel: 'Promoter',
            }),
          ]),
        ]),

        // States
        m('h4', 'Component States'),
        m('.row', [
          m('.col.s12.m4', [
            m('h6', 'Default'),
            m(LikertScale, {
              min: 1,
              max: 5,
              defaultValue: 3,
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
          m('.col.s12.m4', [
            m('h6', 'Read-only'),
            m(LikertScale, {
              min: 1,
              max: 5,
              value: 4,
              readonly: true,
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
          m('.col.s12.m4', [
            m('h6', 'Disabled'),
            m(LikertScale, {
              min: 1,
              max: 5,
              value: 2,
              disabled: true,
              startLabel: 'Low',
              endLabel: 'High',
            }),
          ]),
        ]),

        // Without numbers
        m('h4', 'Without Numbers'),
        m('.row', [
          m('.col.s12', [
            m(LikertScale, {
              label: 'Rate your agreement',
              min: 1,
              max: 5,
              defaultValue: 3,
              showNumbers: false,
              startLabel: 'Strongly Disagree',
              middleLabel: 'Neutral',
              endLabel: 'Strongly Agree',
            }),
            m('p.grey-text', 'The numeric values are hidden, only anchor labels are shown'),
          ]),
        ]),

        m(HighlightedCodeBlock, {
          code: `m(LikertScale, {
  label: 'Rate your agreement',
  showNumbers: false,  // Hide numeric values
  startLabel: 'Strongly Disagree',
  middleLabel: 'Neutral',
  endLabel: 'Strongly Agree',
})`,
        }),

        m('h4', 'Accessibility Features'),
        m('ul', [
          m('li', 'Full keyboard navigation: Tab to focus, Arrow keys to change selection, Space/Enter to confirm'),
          m('li', 'Screen reader support: Announces question, current selection, and range'),
          m('li', 'ARIA labels: Provides descriptive labels for assistive technologies'),
          m('li', 'Focus indicators: Clear visual feedback when navigating with keyboard'),
          m('li', 'Touch-friendly: Minimum 48x48dp touch targets for mobile devices'),
        ]),

        m('h4', 'Comparison: LikertScale vs RadioButtons vs Rating'),
        m('table.striped', [
          m('thead', [
            m('tr', [m('th', 'Feature'), m('th', 'LikertScale'), m('th', 'RadioButtons'), m('th', 'Rating')]),
          ]),
          m('tbody', [
            m('tr', [
              m('td', 'Purpose'),
              m('td', 'Survey questions'),
              m('td', 'Multiple choice'),
              m('td', 'Visual ratings'),
            ]),
            m('tr', [
              m('td', 'Input Type'),
              m('td', 'Radio buttons'),
              m('td', 'Radio buttons'),
              m('td', 'Clickable icons'),
            ]),
            m('tr', [
              m('td', 'Labels'),
              m('td', 'Scale anchors'),
              m('td', 'Option labels'),
              m('td', 'Optional tooltips'),
            ]),
            m('tr', [
              m('td', 'Layout'),
              m('td', 'Horizontal/Vertical'),
              m('td', 'Flexible grid'),
              m('td', 'Horizontal only'),
            ]),
            m('tr', [
              m('td', 'Form Submission'),
              m('td', 'Numeric value'),
              m('td', 'Selected ID'),
              m('td', 'Numeric value'),
            ]),
          ]),
        ]),
        m('h3.header[id=switch]', 'Switch'),
        m(
          '.row',
          m(Switch, {
            label: 'What is your gender?',
            left: 'Man',
            right: 'Woman',
            className: 'col s6 m3',
            checked: state.checked,
            onchange: (checked) => {
              console.log(`Switch checke state is ${checked}`);
              state.checked = checked;
            },
          }),
          m(TextInput, {
            label: 'What is your name',
            className: 'col s6 m9',
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(Switch, {
            label: 'What is your gender?',
            left: 'Man',
            right: 'Woman',
            onchange,
          })`,
        }),
        m('h4.header', 'Row alignment'),
        m('.row', [
          m(NumberInput, {
            label: 'Order',
            className: 'col s4',
          }),
          m(Switch, {
            label: 'Manual mode',
            className: 'col s4',
            checked: state.checked,
            onchange: (checked) => (state.checked = checked),
          }),
          m(TextInput, {
            label: 'Name',
            className: 'col s4',
          }),
        ]),

        m('h3.header[id=dropdown]', 'Dropdown'),
        m(
          '.row',
          m(Dropdown<string>, {
            id: 'hobby',
            iconName: 'my_location',
            label: 'Pick a hobby',
            helperText: 'Help me',
            className: 'col s6',
            // disabled: true,
            checkedId: state.radioId,
            items: [
              { id: 'movies', label: 'Movies', iconName: 'local_movies' },
              { id: 'out', label: 'Going out', iconName: 'restaurant' },
              { id: 'reading', label: 'Reading', iconName: 'import_contacts' },
              { label: '', divider: true },
              { id: 'sex', label: 'Sex', iconName: 'group', disabled: true },
            ],
            onchange: (v) => {
              state.radioId = v;
            },
          })
        ),
        m(HighlightedCodeBlock, {
          newRow: true,
          code: `          m(Dropdown, {
            id: 'hobby',
            iconName: 'my_location',
            label: 'Pick a hobby',
            helperText: 'Help me',
            className: 'col s6',
            // disabled: true,
            value: 'movies',
            items: [
              { label: 'Movies', id: 'movies', iconName: 'local_movies' },
              { label: 'Reading', id: 'reading', iconName: 'import_contacts' },
              { label: 'Eating', id: 'eating', iconName: 'restaurant' },
              { label: '', divider: true },
              { label: 'Sex', id: 'sex', iconName: 'group' },
            ],
            onchange,
          })`,
        }),
      ]),
  };
};
