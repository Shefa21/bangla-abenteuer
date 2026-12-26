import { Phonetic } from "../Phonetic";

const sounds: { spelling: string; text: string; example: string; german: string }[] = [
  { spelling: "Rot und fett", text: "Diese Silbe wird betont. Im Bangla ist es fast immer die erste.", example: "**dhon**-no-bad", german: "danke" },
  { spelling: "bh, dh, gh, kh, th", text: "Mit einem kleinen Luftstoß, b und h fast gleichzeitig. Das „th“ ist nie das englische.", example: "**bha**-lo", german: "gut" },
  { spelling: "e", text: "In manchen Wörtern ganz offen, fast ein Ä.", example: "**ke**-mon", german: "wie" },
  { spelling: "ss und s", text: "„ss“ ist scharf wie in „Tasse“.", example: "**ssa**-lam", german: "Gruß" },
  { spelling: "dsch", text: "Weich wie in „Dschungel“.", example: "**dschem**", german: "Stau" },
  { spelling: "tsch und sch", text: "Wie in „Kutsche“ und „schön“.", example: "**misch**-ti", german: "süß" },
  { spelling: "r", text: "Mit der Zungenspitze gerollt, wie im Bairischen.", example: "**go**-rom", german: "heiß" },
  { spelling: "o-i, e-i, o-u", text: "Beide Laute einzeln hören lassen, aber schnell hintereinander.", example: "**no**-u-ka", german: "Boot" },
  { spelling: "s-t, s-p", text: "Getrennt sprechen, also nie „scht“ oder „schp“.", example: "**ras**-ta", german: "Straße" },
];

/** "Aussprache-Guide für Deutsche", the same rules as in section 3 of SPEC.md. */
export function SoundGuide() {
  return (
    <details className="pixel-box bg-paper">
      <summary className="min-h-13 cursor-pointer px-4 py-3 font-pixel text-sm leading-relaxed">Aussprache</summary>
      <dl className="flex flex-col gap-4 border-t-[3px] border-ink px-4 py-4">
        {sounds.map(({ spelling, text, example, german }) => (
          <div key={spelling}>
            <dt className="text-lg font-black">{spelling}</dt>
            <dd className="text-base">
              {text}{" "}
              <span className="whitespace-nowrap">
                <Phonetic text={example} /> {`(${german})`}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
