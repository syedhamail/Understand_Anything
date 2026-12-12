
import { useEffect, useMemo, useState } from 'react';

import {
  Search,
  X,
  Trash2,
  Clock3,
  Image as ImageIcon,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import { api } from '../services/api';
import type { Analysis } from '../types';

export default function History({
  onOpen,
}: {
  onOpen: (a: any) => void;
}) {
  const [items, setItems] = useState<Analysis[]>([]);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setError('');
      const data = await api.history();
      setItems(data);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Could not load history.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredItems = useMemo(() => {
    const query = q.trim().toLowerCase();

    if (!query) return items;

    return items.filter(item => {
      const title = item.title?.toLowerCase() || '';
      const result = item.result?.toLowerCase() || '';

      return title.includes(query) || result.includes(query);
    });
  }, [items, q]);

  const remove = async (id: number) => {
    if (!confirm('Delete this discovery?')) return;

    try {
      await api.deleteHistory(id);
      setItems(previous => previous.filter(item => item.id !== id));
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Could not delete discovery.'
      );
    }
  };

  const clearAll = async () => {
    if (!items.length) return;

    if (!confirm('Delete all history? This cannot be undone.')) return;

    try {
      await api.clearHistory();
      setItems([]);
      setQ('');
      setError('');
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Could not clear history.'
      );
    }
  };

  return (
    <div className="page-content history-page">

      <style>{`
        .history-page .history-search-panel {
          margin: 25px 0 24px;
        }

        .history-page .history-search {
          min-height: 62px;
          padding: 0 17px;
          display: flex;
          align-items: center;
          gap: 13px;
          border: 1px solid #383a40;
          border-radius: 15px;
          background: linear-gradient(145deg, #17191e, #101114);
          box-shadow: 0 12px 35px #0003;
          transition: border-color .2s, box-shadow .2s;
        }

        .history-page .history-search:focus-within {
          border-color: #ffd400;
          box-shadow: 0 0 0 3px #ffd40015, 0 12px 35px #0003;
        }

        .history-page .history-search > svg {
          width: 20px;
          height: 20px;
          color: #ffd400;
          flex-shrink: 0;
        }

        .history-page .history-search input {
          width: 100%;
          min-width: 0;
          height: 58px;
          padding: 0;
          border: 0;
          outline: none;
          color: #fff;
          background: transparent;
          font-size: 14px;
          box-shadow: none;
        }

        .history-page .history-search input::placeholder {
          color: #777b84;
        }

        .history-page .history-search input:focus {
          border: 0;
          outline: none;
          box-shadow: none;
        }

        .history-page .history-search-clear {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border: 1px solid #3b3d43;
          border-radius: 9px;
          color: #aeb0b8;
          background: #202329;
          cursor: pointer;
          transition: .2s;
        }

        .history-page .history-search-clear:hover {
          color: #ffd400;
          border-color: #ffd400;
          background: #ffd40012;
        }

        .history-page .history-search-meta {
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: #858993;
          font-size: 11px;
        }

        .history-page .history-search-meta b {
          color: #ffd400;
          font-weight: 800;
        }

        .history-page .history-list {
          display: grid;
          gap: 13px;
        }

        .history-page .history-item {
          transition: transform .2s ease, border-color .2s ease;
        }

        .history-page .history-item:hover {
          transform: translateY(-2px);
          border-color: #665a16;
        }

        .history-page .history-item .icon-btn {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 1px solid #383a40;
          border-radius: 10px;
          color: #b8bac1;
          background: #202329;
          transition: .2s;
        }

        .history-page .history-item .icon-btn:hover {
          color: #ffd400;
          border-color: #ffd400;
          background: #ffd40012;
        }

        .history-page .history-empty {
          min-height: 280px;
          padding: 35px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px dashed #393b40;
          border-radius: 17px;
          background: #111317;
          text-align: center;
        }

        .history-page .history-empty-icon {
          width: 62px;
          height: 62px;
          margin-bottom: 17px;
          display: grid;
          place-items: center;
          border: 1px solid #ffd40045;
          border-radius: 18px;
          color: #ffd400;
          background: #ffd40012;
        }

        .history-page .history-empty h3 {
          margin-bottom: 7px;
          color: #fff;
          font-size: 17px;
        }

        .history-page .history-empty p {
          max-width: 350px;
          color: #858993;
          font-size: 12px;
          line-height: 1.7;
        }

        .history-page .history-loading {
          padding: 40px 15px;
          color: #aeb0b8;
          text-align: center;
        }

        @media (max-width: 600px) {
          .history-page .history-search {
            min-height: 55px;
            padding: 0 12px;
            gap: 9px;
          }

          .history-page .history-search input {
            height: 53px;
            font-size: 12px;
          }

          .history-page .history-search-meta {
            font-size: 10px;
          }

          .history-page .history-item {
            grid-template-columns: 38px minmax(0, 1fr) 35px 35px;
            gap: 7px;
            padding: 12px 9px;
          }

          .history-page .history-item .icon-btn {
            width: 34px;
            height: 34px;
          }
        }
      `}</style>

      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR DISCOVERIES</span>

          <h1>Discovery history</h1>

          <p>
            Revisit the objects you have already identified.
          </p>
        </div>

        <button
          className="btn btn-secondary"
          onClick={clearAll}
          disabled={!items.length}
        >
          <Trash2 size={16} />
          Clear all
        </button>
      </div>

      <div className="history-search-panel">
        <div className="history-search">
          <Search />

          <input
            type="search"
            placeholder="Search objects, names or discoveries..."
            value={q}
            onChange={e => setQ(e.target.value)}
            aria-label="Search discovery history"
          />

          {q && (
            <button
              className="history-search-clear"
              onClick={() => setQ('')}
              aria-label="Clear search"
              title="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="history-search-meta">
          <span>
            {q ? 'Search results' : 'Your saved discoveries'}
          </span>

          <span>
            <b>{filteredItems.length}</b>
            {' '}of{' '}
            <b>{items.length}</b>
            {' '}discoveries
          </span>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {loading ? (
        <div className="history-loading">
          Loading your discoveries...
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="history-list">
          {filteredItems.map(item => (
            <div className="history-item" key={item.id}>
              <div className="history-icon">
                <ImageIcon />
              </div>

              <div className="history-info">
                <b>{item.title}</b>

                <span>
                  <Clock3 size={13} />
                  {new Date(item.created_at).toLocaleString()}
                </span>

                <p>
                  {(item.result || '')
                    .replace(/[#*`]/g, '')
                    .slice(0, 120)}
                  ...
                </p>
              </div>

              <button
                className="icon-btn"
                onClick={() =>
                  api.historyItem(item.id).then(onOpen).catch(e =>
                    setError(
                      e instanceof Error
                        ? e.message
                        : 'Could not open discovery.'
                    )
                  )
                }
                title="Open discovery"
                aria-label={`Open ${item.title}`}
              >
                <ArrowUpRight size={18} />
              </button>

              <button
                className="icon-btn"
                onClick={() => remove(item.id)}
                title="Delete discovery"
                aria-label={`Delete ${item.title}`}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="history-empty">
          <div className="history-empty-icon">
            {q ? <Search size={27} /> : <Sparkles size={27} />}
          </div>

          <h3>
            {q ? 'No matching discoveries' : 'No discoveries yet'}
          </h3>

          <p>
            {q
              ? 'Try another search term or clear your search to see all your discoveries.'
              : 'Once you identify an object, your discoveries will appear here.'}
          </p>

          {q && (
            <button
              className="btn btn-secondary"
              style={{ marginTop: 17 }}
              onClick={() => setQ('')}
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  );
}
