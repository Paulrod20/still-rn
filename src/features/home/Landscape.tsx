import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { useTheme } from '@/theme/ThemeProvider';

export function Landscape() {
  const { theme: { landscape } } = useTheme();

  return (
    <View style={styles.frame} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height="100%" viewBox="0 0 560 220">
        <Circle cx="418" cy="60" r="47" fill={landscape.sun} />
        <Path
          d="M0 160C92 53 176 54 273 137C370 220 453 198 560 95V220H0Z"
          fill={landscape.backHill}
        />
        <Path
          d="M0 184C116 113 202 109 282 145C347 175 387 219 449 218C498 218 536 187 560 146V220H0Z"
          fill={landscape.middleHill}
        />
        <Path
          d="M0 203C104 168 191 166 278 190C369 215 467 232 560 177V220H0Z"
          fill={landscape.frontHill}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { aspectRatio: 560 / 220, width: '100%' },
});
