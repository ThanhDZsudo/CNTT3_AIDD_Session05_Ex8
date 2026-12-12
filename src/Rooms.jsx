import {useEffect, useState} from 'react';

const DEFAULT_DATE = '2026-12-14';

export default function Rooms({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`, {signal: controller.signal})
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active && err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedDate]);

  if (loading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error && rooms.length === 0) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Danh sách phòng họp">
      <div className="rooms-toolbar">
        <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
        <label className="rooms-date-picker" htmlFor="rooms-date-input">
          <span>Ngày xem lịch</span>
          <input
            id="rooms-date-input"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value || DEFAULT_DATE)}
          />
        </label>
      </div>
      {error && <p className="error-text">{error}</p>}
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <div className="room-card-header">
                <h2 className="room-name">{room.name}</h2>
                <span className="room-booking-count">{room.bookingCount ?? 0} lịch</span>
              </div>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button
              type="button"
              className="btn-primary room-book-btn"
              onClick={() => onBookRoom(room.id)}
            >
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
