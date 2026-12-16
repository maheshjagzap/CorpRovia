import { StyleSheet, Text, View } from 'react-native';
import type { RouteStop } from '../types/models';
import { colors, radius, spacing } from '../theme/tokens';

interface RouteTimelineProps {
  stops: RouteStop[];
  highlightStop?: string;
}

export function RouteTimeline({ stops, highlightStop }: RouteTimelineProps) {
  return (
    <View>
      {stops.map((stop, index) => {
        const isFirst = index === 0;
        const isLast = index === stops.length - 1;
        const isHighlighted = stop.name === highlightStop;

        return (
          <View key={stop.name} style={styles.row}>
            {/* Timeline column */}
            <View style={styles.timelineCol}>
              {!isFirst ? <View style={styles.lineTop} /> : <View style={styles.lineTopEmpty} />}
              <View
                style={[
                  styles.dot,
                  isFirst && styles.dotFirst,
                  isLast && styles.dotLast,
                  isHighlighted && styles.dotHighlight,
                ]}
              >
                {isHighlighted ? <View style={styles.dotInner} /> : null}
              </View>
              {!isLast ? <View style={styles.lineBottom} /> : <View style={styles.lineBottomEmpty} />}
            </View>

            {/* Content column */}
            <View style={[styles.content, isHighlighted && styles.contentHighlight]}>
              <Text style={[styles.stopName, isHighlighted && styles.stopNameHighlight]}>
                {stop.name}
              </Text>
              <Text style={styles.stopTime}>{stop.time}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const DOT_SIZE = 14;
const LINE_WIDTH = 2;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    minHeight: 60,
  },
  timelineCol: {
    alignItems: 'center',
    width: 32,
  },
  lineTop: {
    backgroundColor: colors.border,
    flex: 1,
    width: LINE_WIDTH,
  },
  lineTopEmpty: {
    flex: 1,
    width: LINE_WIDTH,
  },
  lineBottom: {
    backgroundColor: colors.border,
    flex: 1,
    width: LINE_WIDTH,
  },
  lineBottomEmpty: {
    flex: 1,
    width: LINE_WIDTH,
  },
  dot: {
    alignItems: 'center',
    backgroundColor: colors.border,
    borderRadius: radius.pill,
    height: DOT_SIZE,
    justifyContent: 'center',
    width: DOT_SIZE,
  },
  dotFirst: {
    backgroundColor: colors.primary,
  },
  dotLast: {
    backgroundColor: colors.success,
  },
  dotHighlight: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDark,
    borderWidth: 2,
    height: DOT_SIZE + 4,
    width: DOT_SIZE + 4,
  },
  dotInner: {
    backgroundColor: '#FFF',
    borderRadius: radius.pill,
    height: 6,
    width: 6,
  },
  content: {
    flex: 1,
    paddingBottom: spacing.lg,
    paddingLeft: spacing.md,
    paddingTop: 0,
    justifyContent: 'center',
  },
  contentHighlight: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  stopName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  stopNameHighlight: {
    color: colors.primaryDark,
    fontWeight: '800',
  },
  stopTime: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
});
