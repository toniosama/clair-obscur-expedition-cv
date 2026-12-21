import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';

import { pageMeta } from '~/data';

import Character from '../Character';
import CharacterStats from '../CharacterStats';
import LangSwitch from '../LangSwitch';
import Petals from '../Petals';
import RotateScreen from '../RotateScreen';
import Stage from '../Stage';
import useLang, { restoreLang } from '../store/useLang';
import useLoadout from '../store/useLoadout';
import { PAGE_OF, routeOf, shotOf } from './screen';

export interface StageContext {
  from: string;
}

// The character and stats column persist across screens; only the outlet is swapped, which gives
// the game's single-frame UI cut while the character runs its own transition.
const StageLayout = () => {
  const pathname = routeOf(useLocation().pathname);
  // The screen the visitor came from, updated during the render that changes screen (React's pattern for state
  // derived from a previous prop), so the new screen reads it on its first render.
  const [route, setRoute] = useState({ path: pathname, from: pathname });
  if (route.path !== pathname) setRoute({ path: pathname, from: route.path });
  const { from } = route;
  // The saved loadout is applied after mount, so the server render and hydration both use the default one.
  useEffect(() => {
    void useLoadout.persist.rehydrate();
    void restoreLang();
  }, []);

  // The document follows the language: <html lang>, and the tab's title (the route's own `meta` is static, in the
  // default language).
  const lang = useLang((s) => s.lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = String(pageMeta(PAGE_OF[pathname] ?? 'overview', lang)[0].title);
  }, [lang, pathname]);

  const shot = shotOf(pathname);

  return (
    <>
      <Stage
        backdrop={
          <>
            <Petals layer="back" />
            <Character shot={shot} />
            <Petals layer="front" />
          </>
        }
      >
        <CharacterStats className="absolute left-[1880px] top-[80px] h-[700px] w-[490px]" />
        <Outlet context={{ from } satisfies StageContext} />
      </Stage>
      <RotateScreen />
      <LangSwitch />
    </>
  );
};

export default StageLayout;
