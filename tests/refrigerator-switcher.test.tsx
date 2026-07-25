import { fireEvent, render } from '@testing-library/react-native';
import { RefrigeratorSwitcher } from '@/components/refrigerator-switcher';

const refrigerators = [
  { id: 'one', name: '주방 냉장고', createdAt: 'now' },
  { id: 'two', name: '김치냉장고', createdAt: 'now' },
];

describe('냉장고 전환기', () => {
  test('등록된 냉장고를 선택할 수 있다', async () => {
    const onSelect = jest.fn();
    const screen = await render(<RefrigeratorSwitcher refrigerators={refrigerators} activeId="one" saving={false} onSelect={onSelect} onAdd={jest.fn()} />);
    expect(screen.getByLabelText('주방 냉장고 선택').props.accessibilityState.selected).toBe(true);
    await fireEvent.press(screen.getByLabelText('김치냉장고 선택'));
    expect(onSelect).toHaveBeenCalledWith('two');
  });

  test('새 냉장고 이름을 입력해 추가한다', async () => {
    const onAdd = jest.fn(() => true);
    const screen = await render(<RefrigeratorSwitcher refrigerators={refrigerators} activeId="one" saving={false} onSelect={jest.fn()} onAdd={onAdd} />);
    await fireEvent.press(screen.getByLabelText('냉장고 추가'));
    await fireEvent.changeText(screen.getByLabelText('새 냉장고 이름'), '세 번째 냉장고');
    await fireEvent.press(screen.getByLabelText('냉장고 추가 완료'));
    expect(onAdd).toHaveBeenCalledWith('세 번째 냉장고');
    expect(screen.queryByLabelText('새 냉장고 이름')).toBeNull();
  });
});
