import React, { useState } from 'react';
import { Backpack, Bookmark, PhoneCall, Plus, Trash2, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FIRST_AID_GUIDES } from '../data/guides';
import type { KitItem } from '../types';

export const PreparednessPage: React.FC = () => {
  const {
    kitItems,
    toggleKitItem,
    addKitItem,
    removeKitItem,
    contacts,
    addContact,
    removeContact,
    bookmarks,
    openGuide,
  } = useApp();

  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<KitItem['category']>('Campus Extras');

  const [contactName, setContactName] = useState('');
  const [contactRelation, setContactRelation] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  const packedCount = kitItems.filter((i) => i.checked).length;
  const percent = kitItems.length ? Math.round((packedCount / kitItems.length) * 100) : 0;

  const bookmarkedGuides = FIRST_AID_GUIDES.filter((g) => bookmarks.includes(g.id));

  const handleAddKit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    addKitItem(newItemName, newItemCategory);
    setNewItemName('');
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    addContact(contactName, contactRelation, contactPhone);
    setContactName('');
    setContactRelation('');
    setContactPhone('');
  };

  return (
    <>
      <section className="card">
        <div className="section-header">
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Backpack size={18} color="var(--md-primary)" /> Dorm &amp; Backpack Kit
          </h2>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--md-primary)' }}>
            {packedCount}/{kitItems.length} ({percent}%)
          </span>
        </div>
        <div className="progress-track" style={{ marginBottom: 12 }}>
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>

        <form onSubmit={handleAddKit} className="input-row" style={{ marginBottom: 12 }}>
          <input
            type="text"
            className="text-input"
            placeholder="Add custom item (e.g. Inhaler)"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            aria-label="New first aid kit item"
          />
          <select
            className="text-input"
            style={{ flex: '0 0 120px' }}
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value as KitItem['category'])}
            aria-label="Kit item category"
          >
            <option value="Essentials">Essentials</option>
            <option value="Wound Care">Wound Care</option>
            <option value="Tools & Safety">Tools</option>
            <option value="Campus Extras">Campus</option>
          </select>
          <button type="submit" className="icon-btn" aria-label="Add kit item">
            <Plus size={18} />
          </button>
        </form>

        <div>
          {kitItems.map((item) => (
            <div key={item.id} className="checklist-item">
              <label className="checklist-label">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleKitItem(item.id)}
                />
                <span className={item.checked ? 'checked-text' : ''}>{item.name}</span>
              </label>
              {item.custom && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => removeKitItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <PhoneCall size={18} color="var(--md-primary)" /> Campus &amp; SOS Contacts
        </h2>

        <div style={{ marginBottom: 12 }}>
          {contacts.map((c) => (
            <div key={c.id} className="checklist-item">
              <div>
                <strong style={{ fontSize: '0.9rem' }}>{c.name}</strong>
                <div style={{ fontSize: '0.76rem', color: 'var(--md-text-muted)' }}>
                  {c.relation} · {c.phone}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <a className="secondary-btn" href={`tel:${c.phone}`} style={{ textDecoration: 'none', padding: '6px 10px' }}>
                  Call
                </a>
                {c.id !== 'c-1' && (
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => removeContact(c.id)}
                    aria-label={`Delete ${c.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddContact} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="input-row">
            <input
              type="text"
              className="text-input"
              placeholder="Contact name"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
            />
            <input
              type="text"
              className="text-input"
              placeholder="Role (e.g. Parent)"
              value={contactRelation}
              onChange={(e) => setContactRelation(e.target.value)}
            />
          </div>
          <div className="input-row">
            <input
              type="tel"
              className="text-input"
              placeholder="Phone number"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
            />
            <button type="submit" className="secondary-btn">
              <UserPlus size={16} /> Add
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Bookmark size={18} color="var(--md-primary)" /> Saved Guides ({bookmarkedGuides.length})
        </h2>
        {bookmarkedGuides.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--md-text-muted)' }}>
            Bookmark guides from the Guides tab for instant offline access here.
          </p>
        ) : (
          bookmarkedGuides.map((g) => (
            <div key={g.id} className="checklist-item">
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{g.title}</span>
              <button type="button" className="link-btn" onClick={() => openGuide(g.id)}>
                Open
              </button>
            </div>
          ))
        )}
      </section>
    </>
  );
};
