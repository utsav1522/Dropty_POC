"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = AddressForm;
const react_1 = require("react");
const geocode_1 = require("../api/geocode");
const AddressForm_module_css_1 = __importDefault(require("./AddressForm.module.css"));
const EMPTY_FORM = {
    name: '',
    address: '',
    district: '',
    city: '',
    state: '',
    country: 'India',
    pinCode: '',
    boardingTime: '',
};
function AddressForm({ token, onAdd }) {
    const [form, setForm] = (0, react_1.useState)({ ...EMPTY_FORM });
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const [geocoded, setGeocoded] = (0, react_1.useState)(null);
    function handleChange(e) {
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
            const result = await (0, geocode_1.geocodeAddress)(token, {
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
        }
        catch {
            setError('Could not geocode this address. Try being more specific.');
        }
        finally {
            setLoading(false);
        }
    }
    function handleAdd() {
        if (!geocoded)
            return;
        if (!form.name) {
            setError('Passenger name is required.');
            return;
        }
        if (!form.boardingTime) {
            setError('Boarding time is required.');
            return;
        }
        const order = {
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
    return (<div className={AddressForm_module_css_1.default.container}>
      <h3 className={AddressForm_module_css_1.default.title}>+ Add Passenger</h3>

      <div className={AddressForm_module_css_1.default.row}>
        <div className={AddressForm_module_css_1.default.field}>
          <label>Passenger Name *</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahul Sharma"/>
        </div>
        <div className={AddressForm_module_css_1.default.field}>
          <label>Boarding Time *</label>
          <input name="boardingTime" type="datetime-local" value={form.boardingTime} onChange={handleChange}/>
        </div>
      </div>

      <div className={AddressForm_module_css_1.default.field}>
        <label>Street / Block / Flat *</label>
        <input name="address" value={form.address} onChange={handleChange} placeholder="e.g. A-12, Sector 18"/>
      </div>

      <div className={AddressForm_module_css_1.default.row}>
        <div className={AddressForm_module_css_1.default.field}>
          <label>District</label>
          <input name="district" value={form.district} onChange={handleChange} placeholder="e.g. Gautam Buddha Nagar"/>
        </div>
        <div className={AddressForm_module_css_1.default.field}>
          <label>City *</label>
          <input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Noida"/>
        </div>
      </div>

      <div className={AddressForm_module_css_1.default.row}>
        <div className={AddressForm_module_css_1.default.field}>
          <label>State *</label>
          <input name="state" value={form.state} onChange={handleChange} placeholder="e.g. Uttar Pradesh"/>
        </div>
        <div className={AddressForm_module_css_1.default.field}>
          <label>Pin Code</label>
          <input name="pinCode" value={form.pinCode} onChange={handleChange} placeholder="e.g. 201301"/>
        </div>
      </div>

      {error && <p className={AddressForm_module_css_1.default.error}>{error}</p>}

      {geocoded && (<div className={AddressForm_module_css_1.default.geocoded}>
          <span className={AddressForm_module_css_1.default.geocodedIcon}>📍</span>
          <div>
            <p className={AddressForm_module_css_1.default.geocodedAddress}>{geocoded.address}</p>
            <p className={AddressForm_module_css_1.default.geocodedCoords}>
              {geocoded.lat.toFixed(5)}°N, {geocoded.lng.toFixed(5)}°E
            </p>
          </div>
        </div>)}

      <div className={AddressForm_module_css_1.default.actions}>
        <button className={AddressForm_module_css_1.default.geocodeBtn} onClick={handleGeocode} disabled={loading}>
          {loading ? 'Locating…' : '🔍 Geocode Address'}
        </button>
        {geocoded && (<button className={AddressForm_module_css_1.default.addBtn} onClick={handleAdd}>
            ✓ Add to Route
          </button>)}
      </div>
    </div>);
}
//# sourceMappingURL=AddressForm.js.map