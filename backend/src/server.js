import { createApp } from './app.js';
import { config } from './config.js';
import { createJsonExamRepository } from './examRepository.js';
import { createModelClient } from './modelClient.js';

// PostgreSQL: replace this line with the database version of the repository.
const exams = await createJsonExamRepository(config.examDataFile);

const model = createModelClient({
  url: config.modelUrl,
  name: config.modelName,
  timeoutMs: config.modelTimeoutMs,
});

createApp({ exams, model, corsOrigin: config.corsOrigin }).listen(config.port, (err) => {
  if (err) throw err;
  console.log(`Exam Assistant API: http://localhost:${config.port}`);
  console.log(`Expecting the model at: ${config.modelUrl}`);
});
