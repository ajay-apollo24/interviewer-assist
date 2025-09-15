/**
 * Google Meet Interview Helper Add-on (Apps Script)
 */

const USER_STATE_KEY = 'IH_STATE_V1';

const ROLES = [
  { value: 'developer', label: 'Developer' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'designer', label: 'Designer' },
  { value: 'data-scientist', label: 'Data Scientist' },
];

const ROUNDS = [
  { value: 'problem-solving', label: 'Problem Solving' },
  { value: 'system-design', label: 'System Design' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'coding', label: 'Coding' },
];

// Minimal question bank (extensible). Organized by role -> round -> category[] -> questions[]
const QUESTION_BANK = {
  developer: {
    'problem-solving': {
      fundamentals: [
        'Walk me through how you decompose unfamiliar problems.',
        'How do you validate assumptions when information is incomplete?',
      ],
      tradeoffs: [
        'Describe a time you chose simplicity over completeness and why.',
        'What signals tell you to stop exploring and commit to a direction?',
      ],
    },
    'system-design': {
      requirements: [
        'Clarify functional and non-functional requirements for a URL shortener.',
        'What are the key constraints for a chat system at scale?',
      ],
      scaling: [
        'How would you partition and cache to handle 10x traffic?',
        'Discuss consistency models and where you would relax them.',
      ],
    },
    coding: {
      data_structures: [
        'Given a stream of numbers, design a data structure to get median in O(log n).',
        'Implement LRU cache and explain complexity trade-offs.',
      ],
      correctness: [
        'How do you approach writing tests for tricky edge cases?',
        'Debug an intermittent failure: how do you narrow it down?',
      ],
    },
    behavioral: {
      collaboration: [
        'Tell me about a conflict you resolved within your team.',
        'Describe a time you influenced a decision without authority.',
      ],
      ownership: [
        'Describe an initiative you led end-to-end and key lessons.',
        'When did you miss a commitment and how did you handle it?',
      ],
    },
  },
  pm: {
    'problem-solving': {
      framing: [
        'How would you size the market for a new feature?',
        'Walk through your approach to prioritizing a roadmap with limited data.',
      ],
      execution: [
        'How do you identify and mitigate execution risks early?',
        'Tell me how you define success metrics before launch.',
      ],
    },
    behavioral: {
      stakeholders: [
        'Describe a tough stakeholder situation and your approach.',
        'Tell me about aligning engineering and design under a tight deadline.',
      ],
      decisions: [
        'When did you make a contrarian decision? Outcomes and learning?',
        'How do you make decisions with conflicting metrics?',
      ],
    },
  },
};

function onHomepage(e) {
  const state = getState_();
  return buildHomeCard_(state);
}

function handleSetupSubmit(e) {
  const form = (e && e.commonEventObject && e.commonEventObject.formInputs) || {};
  const role = getStringInput_(form, 'role');
  const round = getStringInput_(form, 'round');
  const state = getState_();
  state.role = role || state.role || '';
  state.round = round || state.round || '';
  // Refresh suggestions when both selected
  if (state.role && state.round) {
    const newSuggestions = generateSuggestionsFromBank_(state.role, state.round);
    state.suggestions = Array.isArray(newSuggestions) ? newSuggestions : [];
    state.pending = state.suggestions.map(function(q) { return q.id; });
  }
  saveState_(state);
  return buildHomeCard_(state);
}

function handleAddCustomQuestion(e) {
  const form = (e && e.commonEventObject && e.commonEventObject.formInputs) || {};
  const text = getStringInput_(form, 'customQuestion');
  const state = getState_();
  if (text) {
    const q = { id: Utilities.getUuid(), text: text, source: 'custom', category: 'custom' };
    // Ensure arrays are initialized
    if (!Array.isArray(state.suggestions)) state.suggestions = [];
    if (!Array.isArray(state.pending)) state.pending = [];
    state.suggestions.push(q);
    state.pending.push(q.id);
    saveState_(state);
  }
  return buildHomeCard_(state);
}

function handleAskQuestion(e) {
  const params = (e && e.commonEventObject && e.commonEventObject.parameters) || {};
  const qid = params.qid;
  const state = getState_();
  state.activeQuestionId = qid;
  // Move from pending to asked (placeholder entry)
  const q = state.suggestions.find(function(s) { return s.id === qid; });
  if (q) {
    state.pending = state.pending.filter(function(id) { return id !== qid; });
    state.asked.push({ id: q.id, text: q.text, rating: '', notes: '', ts: Date.now() });
  }
  saveState_(state);
  return buildHomeCard_(state);
}

function handleRateQuestion(e) {
  const params = (e && e.commonEventObject && e.commonEventObject.parameters) || {};
  const qid = params.qid;
  const rating = params.rating;
  const state = getState_();
  const asked = state.asked.find(function(a) { return a.id === qid; });
  if (asked) asked.rating = rating;
  saveState_(state);
  return buildHomeCard_(state);
}

function handleSaveNotes(e) {
  const form = (e && e.commonEventObject && e.commonEventObject.formInputs) || {};
  const qid = getStringInput_(form, 'notes_qid');
  const notes = getStringInput_(form, 'notes');
  const state = getState_();
  const asked = state.asked.find(function(a) { return a.id === qid; });
  if (asked) asked.notes = notes || '';
  saveState_(state);
  return buildHomeCard_(state);
}

function handleSuggestNext(e) {
  const state = getState_();
  const next = suggestNext_(state);
  if (next) {
    state.activeQuestionId = next.id;
    state.pending = state.pending.filter(function(id) { return id !== next.id; });
    state.asked.push({ id: next.id, text: next.text, rating: '', notes: '', ts: Date.now() });
    saveState_(state);
  }
  return buildHomeCard_(state);
}

// -------------------- UI --------------------

function buildHomeCard_(state) {
  const cs = CardService;
  const card = cs.newCardBuilder();

  // Header
  card.setHeader(cs.newCardHeader().setTitle('Interview Helper').setSubtitle('Plan, ask, adapt in Meet'));

  // Section: Setup
  const setup = cs.newCardSection().setHeader('Setup');
  const roleSel = cs
    .newSelectionInput()
    .setType(cs.SelectionInputType.DROPDOWN)
    .setFieldName('role')
    .setTitle('Role')
    .setOnChangeAction(cs.newAction().setFunctionName('handleSetupSubmit'));
  ROLES.forEach(function(r) { roleSel.addItem(r.label, r.value, r.value === state.role); });
  const roundSel = cs
    .newSelectionInput()
    .setType(cs.SelectionInputType.DROPDOWN)
    .setFieldName('round')
    .setTitle('Round')
    .setOnChangeAction(cs.newAction().setFunctionName('handleSetupSubmit'));
  ROUNDS.forEach(function(r) { roundSel.addItem(r.label, r.value, r.value === state.round); });

  setup.addWidget(roleSel).addWidget(roundSel);
  card.addSection(setup);

  // Section: Suggestions
  const suggestions = cs.newCardSection().setHeader('Suggestions');
  if (state.role && state.round && state.suggestions.length) {
    state.suggestions.forEach(function(q) {
      const decorated = cs
        .newDecoratedText()
        .setText(q.text)
        .setBottomLabel(q.category + (q.source === 'custom' ? ' • custom' : ''))
        .setWrapText(true);
      const askAction = cs
        .newAction()
        .setFunctionName('handleAskQuestion')
        .setParameters({ qid: q.id });
      const askBtn = cs.newTextButton().setText('Ask').setOnClickAction(askAction);
      decorated.setButton(askBtn);
      suggestions.addWidget(decorated);
    });
  } else {
    suggestions.addWidget(
      cs.newDecoratedText().setText('Select a role and round to get suggestions.').setWrapText(true)
    );
  }
  card.addSection(suggestions);

  // Section: Add custom question
  const custom = cs.newCardSection().setHeader('Add Custom');
  const input = cs
    .newTextInput()
    .setFieldName('customQuestion')
    .setTitle('Question')
    .setMultiline(true)
    .setHint('Add your own question');
  const addAction = cs.newAction().setFunctionName('handleAddCustomQuestion');
  const addBtn = cs.newTextButton().setText('Add').setOnClickAction(addAction);
  custom.addWidget(input).addWidget(addBtn);
  card.addSection(custom);

  // Section: Active/Recent question notes and rating
  if (state.asked.length) {
    const latest = state.asked[state.asked.length - 1];
    const QA = cs.newCardSection().setHeader('Notes & Rating');
    QA.addWidget(cs.newDecoratedText().setText(latest.text).setWrapText(true));

    // Rating buttons
    const ratingRow = cs.newButtonSet();
    [['Strong', 'strong'], ['Mixed', 'mixed'], ['Weak', 'weak']].forEach(function(item) {
      const label = item[0];
      const key = item[1];
      const rateAction = cs
        .newAction()
        .setFunctionName('handleRateQuestion')
        .setParameters({ qid: latest.id, rating: key });
      ratingRow.addButton(cs.newTextButton().setText(label + (latest.rating === key ? ' ✓' : '')).setOnClickAction(rateAction));
    });
    QA.addWidget(ratingRow);

    // Notes field
    QA.addWidget(
      cs
        .newTextInput()
        .setFieldName('notes')
        .setTitle('Notes')
        .setMultiline(true)
        .setValue(latest.notes || '')
    );
    // Hidden field to carry qid for notes
    QA.addWidget(cs.newTextInput().setFieldName('notes_qid').setValue(latest.id).setVisible(false));

    const saveNotes = cs
      .newTextButton()
      .setText('Save Notes')
      .setOnClickAction(cs.newAction().setFunctionName('handleSaveNotes'));
    const nextBtn = cs
      .newTextButton()
      .setText('Suggest Next →')
      .setOnClickAction(cs.newAction().setFunctionName('handleSuggestNext'));

    QA.addWidget(cs.newButtonSet().addButton(saveNotes).addButton(nextBtn));
    card.addSection(QA);
  }

  return card.build();
}

// -------------------- Logic --------------------

function generateSuggestionsFromBank_(role, round) {
  const list = [];
  const roleObj = QUESTION_BANK[role] || {};
  const roundObj = roleObj[round] || {};
  Object.keys(roundObj).forEach(function(category) {
    (roundObj[category] || []).forEach(function(text) {
      list.push({ id: Utilities.getUuid(), text: text, source: 'bank', category: category });
    });
  });
  // Basic sort: fundamentals -> requirements -> scaling -> others
  return list;
}

function suggestNext_(state) {
  if (!state.pending.length) return null;
  // Heuristic: if last rating is weak/mixed, try same category follow-up if available
  if (state.asked.length) {
    const last = state.asked[state.asked.length - 1];
    if (last.rating && last.rating !== 'strong') {
      const lastSug = state.suggestions.find(function(s) { return s.id === last.id; }) || { category: guessCategory_(state, last.id) };
      const followUp = state.suggestions.find(function(s) {
        return state.pending.includes(s.id) && s.category === lastSug.category;
      });
      if (followUp) return followUp;
    }
  }
  // Otherwise next pending
  const nextId = state.pending[0];
  return state.suggestions.find(function(s) { return s.id === nextId; }) || null;
}

function guessCategory_(state, qid) {
  const s = state.suggestions.find(function(x) { return x.id === qid; });
  return s ? s.category : 'general';
}

// Placeholder for future AI generation (Vertex AI / OpenAI)
function generateAIQuestions_(state) {
  // Integrate external service here; return [] for now
  return [];
}

// -------------------- State --------------------

function defaultState_() {
  return {
    role: '',
    round: '',
    suggestions: [],
    pending: [],
    asked: [],
    activeQuestionId: '',
  };
}

function getState_() {
  const props = PropertiesService.getUserProperties();
  const raw = props.getProperty(USER_STATE_KEY);
  if (!raw) return defaultState_();
  try {
    const obj = JSON.parse(raw);
    // sanitize minimal
    obj.suggestions = obj.suggestions || [];
    obj.pending = obj.pending || [];
    obj.asked = obj.asked || [];
    return obj;
  } catch (e) {
    return defaultState_();
  }
}

function saveState_(state) {
  const props = PropertiesService.getUserProperties();
  props.setProperty(USER_STATE_KEY, JSON.stringify(state));
}

// -------------------- Utils --------------------

function getStringInput_(formInputs, fieldName) {
  if (!formInputs || !formInputs[fieldName]) return '';
  const arr = formInputs[fieldName].stringInputs && formInputs[fieldName].stringInputs.value;
  return (arr && arr[0]) || '';
}

