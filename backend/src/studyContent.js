const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const textList = (count) => ({
  type: 'array',
  minItems: count,
  maxItems: count,
  items: { type: 'string', minLength: 15, maxLength: 160 },
});

const SYSTEM =
  'You are a study coach for university students. Write short, practical, specific advice in plain English. ' +
  'Each item is one complete sentence that starts with a verb. ' +
  'Never mention exam dates, times, venues, web links or book titles.';

const TIPS_SCHEMA = {
  type: 'object',
  properties: { preparation: textList(4), revision: textList(3) },
  required: ['preparation', 'revision'],
  additionalProperties: false,
};

/** @returns {Promise<{preparation: string[], revision: string[]}>} */
export function generateTips(model, exam, question) {
  const prompt = [
    `Course: ${exam.title}`,
    `Topics: ${exam.topics.join('; ')}`,
    `The student asked: ${question}`,
    '',
    'Give "preparation": 4 ways to prepare, each about one of the topics above.',
    'Give "revision": 3 revision exercises the student can do on these topics.',
  ].join('\n');

  return model.generateJson(
    [{ role: 'system', content: SYSTEM }, { role: 'user', content: prompt }],
    TIPS_SCHEMA,
    (r) => [r.preparation, r.revision].every((list) => Array.isArray(list) && list.length > 0 && list.every(isText)),
  );
}

const ACTIVITIES_SCHEMA = {
  type: 'object',
  properties: Object.fromEntries(
    ['learn', 'practise', 'recall'].map((key) => [key, { type: 'string', minLength: 15, maxLength: 160 }]),
  ),
  required: ['learn', 'practise', 'recall'],
  additionalProperties: false,
};

/**
 * Asks about one topic at a time: the model card says GRAFT is weak at long
 * plans and does best with one clear task.
 * @returns {Promise<{topic: string, activities: string[]}[]>}
 */
export async function generateTopicActivities(model, exam) {
  const results = [];
  for (const topic of exam.topics) {
    const prompt = [
      `Course: ${exam.title}`,
      `Topic: ${topic}`,
      '',
      'Suggest three study activities for this topic only:',
      '"learn": how to learn the main ideas.',
      '"practise": a practical exercise.',
      '"recall": a way to test yourself without notes.',
    ].join('\n');
    const r = await model.generateJson(
      [{ role: 'system', content: SYSTEM }, { role: 'user', content: prompt }],
      ACTIVITIES_SCHEMA,
      (reply) => isText(reply.learn) && isText(reply.practise) && isText(reply.recall),
    );
    results.push({ topic, activities: [r.learn, r.practise, r.recall] });
  }
  return results;
}
