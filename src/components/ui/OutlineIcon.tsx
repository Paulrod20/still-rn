import Svg, { Path } from 'react-native-svg';

import { colors } from '@/theme/colors';

const paths = {
  home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3l1.42 1.42m0-14.14l-1.42 1.42m-11.3 11.3l-1.42 1.42M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z',
  scripture: 'M12 6c-3-2-6-2.5-9-2v15c3-.5 6 0 9 2 3-2 6-2.5 9-2V4c-3-.5-6 0-9 2Zm0 0v15',
  breathe: 'M3 8h10a2.5 2.5 0 1 0-2.5-2.5M3 12h15a2.5 2.5 0 1 0-2.5-2.5M3 16h10a2.5 2.5 0 1 1-2.5 2.5',
  prayer: 'M20.8 8.6c0 4.4-4.7 8.3-8.8 11.4-4.1-3.1-8.8-7-8.8-11.4a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z',
  journal: 'M18 10V5a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h4M8 2v4m7-4v4M8 9h7m-7 4h4m2 8 1-4 4.5-4.5 2.5 2.5-4.5 4.5Z',
};

export type OutlineIconName = keyof typeof paths;

export function OutlineIcon({ name, size = 24 }: { name: OutlineIconName; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Path
        d={paths[name]}
        stroke={colors.text}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
