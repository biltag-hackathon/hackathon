// Compact topic records for the grade content files.
// [question, right answer, wrong answer, wrong answer, explanation]
export type Card = [string, string, string, string, string];
// [id, subject, unit title, topic title, intro, example, ...questions]
// Subjects: 0 Matematik, 1 Fen, 2 Türkçe, 3 İngilizce, 4 Sosyal, 5 Kodlama,
// 6 Hayat bilgisi, 7 İnkılap tarihi. The unit title must match curriculum.ts.
export type Raw = [string, number, string, string, string, string, ...Card[]];
export const [M, F, T, E, S, K, H, I] = [0, 1, 2, 3, 4, 5, 6, 7];
