import { Component, ErrorInfo, PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from './common';

interface State { error: boolean }
export class AppErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { error: false };
  static getDerivedStateFromError(): State { return { error: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { if (__DEV__) console.warn('화면 오류', error, info.componentStack); }
  render(): ReactNode { if (this.state.error) return <View style={styles.wrap}><Text style={styles.icon}>🧊</Text><Text style={styles.title}>화면을 표시하지 못했습니다</Text><Text style={styles.body}>앱을 다시 열어 주세요. 저장된 데이터는 삭제되지 않습니다.</Text><PrimaryButton label="다시 시도" onPress={() => this.setState({ error: false })} /></View>; return this.props.children; }
}
const styles = StyleSheet.create({ wrap: { flex: 1, backgroundColor: '#fbfaf5', justifyContent: 'center', padding: 28, gap: 12 }, icon: { fontSize: 48, textAlign: 'center' }, title: { fontSize: 24, fontWeight: '800', textAlign: 'center' }, body: { color: '#68746b', textAlign: 'center', marginBottom: 12 } });
