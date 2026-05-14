import { useState } from 'react';
import { geocodeAddress, type GeocodeAddressRequest } from '../api/geocode';
import styles from './AddressForm.module.css';

export interface PassengerOrder {
  id: string;
  Name: string;
  address: string;
  longitude: number;
  latitude: number;
  boardingTime: string;
  ServiceTime: number;
  MaxViolationTime1: number;
  DeliveryQuantities: string;
}

interface Props {
  token: string;
  onAdd: (order: PassengerOrder) => void;
}

const EMPTY_FORM: GeocodeAddressRequest & {
  name: string;
  boardingTime: string;
} = {
  name: '',
  address: '',
  district: '',
  city: '',
  state: '',
  country: 'India',
  pinCode: '',
  boardingTime: '',
};

export default function AddressForm({ token, onAdd }: Props) {
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [geocoded, setGeocoded] = useState<{
    address: string;
    lat: number;
    lng: number;
  } | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setGeocoded(null);
    setError(null);
  }

  async function handleGeocode() {
    if (!form.address || !form.city || !form.state) {
      setError('Address, City and State are required.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await geocodeAddress(token, {
        address: form.address,
        district: form.district,
        city: form.city,
        state: form.state,
        country: form.country,
        pinCode: form.pinCode,
      });
      setGeocoded({
        address: result.address,
        lat: result.latitude,
        lng: result.longitude,
      });
    } catch {
      setError('Could not geocode this address. Try being more specific.');
    } finally {
      setLoading(false);
    }
  }

  function handleAdd() {
    if (!geocoded) return;
    if (!form.name) {
      setError('Passenger name is required.');
      return;
    }
    if (!form.boardingTime) {
      setError('Boarding time is required.');
      return;
    }

    const order: PassengerOrder = {
      id: crypto.randomUUID(),
      Name: form.name,
      address: geocoded.address,
      longitude: geocoded.lng,
      latitude: geocoded.lat,
      boardingTime: new Date(form.boardingTime).toISOString(),
      ServiceTime: 5,
      MaxViolationTime1: 30,
      DeliveryQuantities: '1',
    };
    onAdd(order);
    setForm({ ...EMPTY_FORM });
    setGeocoded(null);
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>+ Add Passenger</h3>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Passenger Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
          />
        </div>
        <div className={styles.field}>
          <label>Boarding Time *</label>
          <input
            name="boardingTime"
            type="datetime-local"
            value={form.boardingTime}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label>Street / Block / Flat *</label>
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="e.g. A-12, Sector 18"
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>District</label>
          <input
            name="district"
            value={form.district}
            onChange={handleChange}
            placeholder="e.g. Gautam Buddha Nagar"
          />
        </div>
        <div className={styles.field}>
          <label>City *</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g. Noida"
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>State *</label>
          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="e.g. Uttar Pradesh"
          />
        </div>
        <div className={styles.field}>
          <label>Pin Code</label>
          <input
            name="pinCode"
            value={form.pinCode}
            onChange={handleChange}
            placeholder="e.g. 201301"
          />
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {geocoded && (
        <div className={styles.geocoded}>
          <span className={styles.geocodedIcon}>📍</span>
          <div>
            <p className={styles.geocodedAddress}>{geocoded.address}</p>
            <p className={styles.geocodedCoords}>
              {geocoded.lat.toFixed(5)}°N, {geocoded.lng.toFixed(5)}°E
            </p>
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button
          className={styles.geocodeBtn}
          onClick={handleGeocode}
          disabled={loading}
        >
          {loading ? 'Locating…' : '🔍 Geocode Address'}
        </button>
        {geocoded && (
          <button className={styles.addBtn} onClick={handleAdd}>
            ✓ Add to Route
          </button>
        )}
      </div>
    </div>
  );
}
