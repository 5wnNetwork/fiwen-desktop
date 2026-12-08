/** Vietnamese copy for this package, layered over the English baseline. */
import { en } from './locales.ts'

/** Vietnamese dictionary for `agent-team`, key-checked against upstream `en`. */
const viPartial = {
  'mode.on': 'Bật',
  'mode.off': 'Tắt',
  'status.pending': 'Đang chờ',
  'status.in_progress': 'Đang thực hiện',
  'status.completed': 'Hoàn thành',
  'progress.completed': '{count} đã xong',
  'progress.active': '{count} đang chạy',
  'progress.pending': '{count} đang chờ',
  'command.title': 'Agent team',
  'command.running': 'Đang chạy',
  'command.done': 'Đã xong',
  'command.failed': 'Thất bại',
  'command.failedReason': 'Thất bại: {reason}',
  'mode.label': 'Bật Agent team',
  'mode.description': 'Phối hợp công việc và tiến độ giữa các agent bằng bảng tác vụ chung để có kết quả tốt hơn với việc phức tạp, với chi phí token cao hơn tương ứng.',
  'mode.failed': 'Không xác nhận được việc lưu thiết lập Agent team. Hãy thử lại: {message}',
  'disable.title': 'Tắt Agent team?',
  'disable.description': 'Tắt Agent team giữa cuộc trò chuyện sẽ dừng việc dùng các công cụ tác vụ chung và hướng dẫn phối hợp nhóm.',
  'disable.warning': 'Tắt nó có thể ảnh hưởng tới việc tái sử dụng bộ nhớ đệm, làm tăng lượng token và chi phí tiếp theo, và ảnh hưởng tới việc cộng tác trong nhiệm vụ hiện tại.',
  'disable.cancel': 'Hủy',
  'disable.confirm': 'Tắt',
  'disable.close': 'Đóng',
} satisfies Partial<Record<keyof typeof en, string>>

/** Vietnamese dictionary; keys added after the translation read English. */
export const vi = { ...en, ...viPartial } as typeof en
