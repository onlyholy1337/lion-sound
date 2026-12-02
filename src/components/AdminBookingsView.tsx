import { useEffect, useState } from 'react';
import { ArrowLeft, Download, Inbox, Trash2 } from 'lucide-react';
import { BOOKINGS_STORAGE_KEY, StoredBooking } from './BookingModal';
import { SITE_INFO } from '../data/lionData';

export default function AdminBookingsView() {
  const [items, setItems] = useState<StoredBooking[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      setItems(raw ? JSON.parse(raw) : []);
    } catch {
      setItems([]);
    }
  }, []);

  function updateStatus(id: string, status: StoredBooking['status']) {
    const next = items.map((x) => (x.id === id ? { ...x, status } : x));
    setItems(next);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
  }

  function removeItem(id: string) {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
  }

  function exportCsv() {
    const header = 'Дата,Имя,Телефон,Авто,Услуга,Ориентир,Статус,Комментарий\n';
    const rows = items
      .map((r) =>
        [
          new Date(r.createdAt).toLocaleString('ru-RU'),
          r.name,
          r.phone,
          r.carModel,
          r.service,
          r.priceHint,
          r.status,
          r.comment,
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lion-sound-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#030304] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5A924]">
              {SITE_INFO.brand} · Входящие записи
            </div>
            <h1 className="font-display mt-1 text-[54px] text-white">
              ЖУРНАЛ ЗАЯВОК
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            {items.length > 0 && (
              <button
                type="button"
                onClick={exportCsv}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[13.5px] font-medium hover:border-[#E5A924]"
              >
                <Download className="h-4 w-4" />
                <span>Скачать CSV</span>
              </button>
            )}
            <a
              href="./"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[13.5px] font-bold text-[#08080A] hover:bg-[#E5A924]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>На сайт</span>
            </a>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-[24px] border border-white/10 bg-[#0B0B0D] px-6 py-16 text-center">
            <Inbox className="h-10 w-10 text-[#6B707A]" />
            <h2 className="mt-4 text-[20px] font-semibold text-white">
              Заявок пока нет
            </h2>
            <p className="mt-2 max-w-[420px] text-[14px] text-[#9FA3AC]">
              Здесь отображаются реальные обращения, отправленные через форму записи на сайте.
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-[20px] border border-white/10 bg-[#0B0B0D] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-[12px] text-[#8B909B]">
                      {new Date(item.createdAt).toLocaleString('ru-RU')}
                    </div>
                    <div className="mt-1 text-[18px] font-semibold text-white">
                      {item.name} · {item.phone}
                    </div>
                    <div className="mt-1 text-[14px] text-[#E5A924]">
                      {item.service} ({item.priceHint})
                    </div>
                    <div className="mt-1 text-[13.5px] text-[#9FA3AC]">
                      Авто: {item.carModel}
                    </div>
                    {item.comment && (
                      <div className="mt-2 text-[13.5px] text-[#D0D3DA]">
                        {item.comment}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(
                          item.id,
                          e.target.value as StoredBooking['status']
                        )
                      }
                      className="rounded-lg border border-white/20 bg-[#030304] px-3 py-1.5 text-[13px] text-white"
                    >
                      <option value="new">Новая</option>
                      <option value="confirmed">Подтверждена</option>
                      <option value="done">Выполнена</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Удалить запись"
                      className="cursor-pointer rounded-lg border border-white/15 p-2 text-[#9FA3AC] hover:border-red-400 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
