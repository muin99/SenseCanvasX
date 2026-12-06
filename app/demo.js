export const resources = [
  { id: 'graph', type: 'Interactive graph', title: 'How does a parabola move?', detail: 'Trace a quadratic using its curve, coordinate table, or audio.', tags: 'quadratic calculus math stem mathematics chart x squared' },
  { id: 'video', type: 'Video study', title: 'The essence of calculus', detail: 'Explore an external video and a separate, authored study example.', tags: 'calculus math stem captions video derivative rate mathematics' },
  { id: 'research', type: 'Research source', title: 'ChartQA', detail: 'Read a plain-language note about a benchmark for reasoning with charts.', tags: 'research ai machine learning accessibility math stem mathematics chart' },
];

export const preferences = [
  ['audio', 'Spoken support', 'Show read-aloud controls for workspace guidance and graph coordinates.'],
  ['large', 'Larger text', 'Increase text size across the workspace.'],
  ['contrast', 'High contrast', 'Use stronger boundaries and text contrast.'],
  ['simple', 'Plain language', 'Default to the simpler version of study notes.'],
  ['table', 'Data table first', 'Open graphs in a keyboard-friendly table.'],
  ['text', 'Text-first video', 'Open video studies on the text notes tab.'],
];

export const points = Array.from({ length: 9 }, (_, index) => {
  const x = index - 4;
  return { x, y: x * x };
});

export const studyNotes = [
  ['01', 'Change over an interval', 'Divide the change in the output by the change in the input to find the average rate of change.'],
  ['02', 'Change at one point', 'Use smaller intervals around a point to approach its instantaneous rate of change.'],
  ['03', 'Connect it to the graph', 'At a smooth point, the slope of the tangent line gives the derivative.'],
];

export const answers = [
  { question: 'Where does the curve turn?', answer: 'The curve turns at x = 0, y = 0. This is the lowest point. It falls to the left of zero and rises to the right.', source: 'graph' },
  { question: 'What is a derivative?', answer: 'A derivative tells you how fast a quantity is changing at a particular point. On a smooth curve, it is the slope of the tangent line there.', source: 'video' },
  { question: 'What did ChartQA measure?', answer: 'ChartQA evaluates whether systems can answer questions about charts, including questions that involve comparing values or performing calculations.', source: 'research' },
];
