import { transitionWords } from "@/data";

const LAST_WORD_KEY = "kaine-last-transition-word";

let deck: string[] = [];
let lastWord: string | null = null;

/** Storage can be blocked (private windows); the shuffle works without it. */
function readLastWord(): string | null {
	try {
		return sessionStorage.getItem(LAST_WORD_KEY);
	} catch {
		return null;
	}
}

function saveLastWord(word: string) {
	try {
		sessionStorage.setItem(LAST_WORD_KEY, word);
	} catch {}
}

/**
 * Next word for the page overlay, dealt from a shuffled deck: no fixed order and
 * no link to the page, every word shows before any repeats, and the same word
 * never shows twice in a row, even across a reload. Call in the browser only.
 */
export function nextTransitionWord(): string {
	lastWord ??= readLastWord();

	if (deck.length === 0) {
		deck = [...transitionWords];
		for (let i = deck.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[deck[i], deck[j]] = [deck[j], deck[i]];
		}
		// Words are dealt from the end. Move a would-be repeat to the bottom.
		if (deck.length > 1 && deck[deck.length - 1] === lastWord) {
			deck.unshift(deck.pop() as string);
		}
	}

	const word = deck.pop() as string;
	lastWord = word;
	saveLastWord(word);
	return word;
}
