import { readFile } from 'node:fs/promises';
import { normaliseCode } from './parseMessage.js';

/**
 * @typedef {object} Exam
 * @property {string} code     e.g. "SWE4206"
 * @property {string} title
 * @property {string} date     "YYYY-MM-DD" (a string, never a JS Date)
 * @property {string} time     shown to students exactly as stored
 * @property {string} venue    shown to students exactly as stored
 * @property {string[]} topics
 */

/**
 * An exam repository is any object with:
 *   findByCode(code: string): Promise<Exam | null>
 * `code` arrives normalised: upper case, no spaces or hyphens.
 *
 * This JSON version is a stand-in. The PostgreSQL version only has to provide
 * the same method and be passed to createApp() in server.js.
 */
export async function createJsonExamRepository(file) {
  const exams = JSON.parse(await readFile(file, 'utf8'));
  const byCode = new Map(exams.map((exam) => [normaliseCode(exam.code), exam]));
  return {
    async findByCode(code) {
      return byCode.get(code) ?? null;
    },
  };
}
