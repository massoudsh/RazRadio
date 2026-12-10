const persianNumber = new Intl.NumberFormat("fa-IR");

export function faNumber(value: number): string {
  return persianNumber.format(value);
}

const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Converts ASCII digits inside a string, e.g. "18:00" → "۱۸:۰۰". */
export function faDigits(value: string): string {
  return value.replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

export function faPadded(value: number): string {
  return faNumber(value).padStart(2, "۰");
}

const AUDIO_EXTENSION = /\.(m4a|mp3|wav|ogg|aac|flac)$/i;

export function isAudioFile(file: { name: string; type: string }): boolean {
  return file.type.startsWith("audio/") || AUDIO_EXTENSION.test(file.name);
}
