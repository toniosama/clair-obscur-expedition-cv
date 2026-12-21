import { LANGS, type Lang, UI } from '~/data';

import useLang from '../store/useLang';
import useT from '../useT';
import './style.scss';

const NAMES: Record<Lang, string> = { fr: 'Français', en: 'English' };

// The FR / EN switch, fixed to the window's top right corner (not the stage's: the stage is letterboxed). It sits above
// the start screen too, so the language can be chosen before entering; the start screen ignores pointers and keys that
// land on it (data-lang-switch).
const LangSwitch = () => {
  const t = useT();
  const lang = useLang((s) => s.lang);
  const setLang = useLang((s) => s.setLang);
  return (
    <div
      className="LangSwitch"
      role="group"
      aria-label={t(UI.languageSwitch)}
      data-lang-switch
      onPointerDown={(event) => event.stopPropagation()}
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className="LangSwitch-option"
          lang={code}
          title={NAMES[code]}
          aria-label={NAMES[code]}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LangSwitch;
