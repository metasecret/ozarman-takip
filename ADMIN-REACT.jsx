import React, { useState } from 'react';
import { Package, Truck, Ship, MapPin, CheckCircle, Clock, User, Plus, Edit, Trash2, Save, X, Search } from 'lucide-react';

const OzarmanAdminPanel = () => {
  const statusSteps = [
    { id: 'picked', label: 'Türkiye\'den Alındı', icon: CheckCircle },
    { id: 'mersin', label: 'Mersin Limanı', icon: MapPin },
    { id: 'ship', label: 'Gemide', icon: Ship },
    { id: 'kktc', label: 'Kıbrıs Limanı', icon: MapPin },
    { id: 'customs', label: 'Gümrük İşlemleri', icon: Package },
    { id: 'delivered', label: 'Teslim Edildi', icon: Truck }
  ];

  // Initial Data
  const [vehicles, setVehicles] = useState([
    { id: 'V001', plate: '33 ABC 123', driver: 'Mehmet Yılmaz', phone: '0542 111 2233', available: false },
    { id: 'V002', plate: '33 XYZ 456', driver: 'Ali Demir', phone: '0533 222 3344', available: false },
    { id: 'V003', plate: '01 DEF 789', driver: 'Hasan Kaya', phone: '0544 333 4455', available: true },
    { id: 'V004', plate: '06 GHI 321', driver: 'Mustafa Çelik', phone: '0555 444 5566', available: true },
    { id: 'V005', plate: '35 JKL 654', driver: 'Ahmet Arslan', phone: '0532 555 6677', available: true }
  ]);

  const [customers, setCustomers] = useState([
    { id: 'C001', name: 'Ahmet Yılmaz', phone: '0542 111 2233', company: 'ABC Lojistik', email: 'ahmet@abc.com' },
    { id: 'C002', name: 'Mehmet Demir', phone: '0533 222 3344', company: 'XYZ Nakliyat', email: 'mehmet@xyz.com' },
    { id: 'C003', name: 'Ayşe Kaya', phone: '0544 333 4455', company: 'DEF Ticaret', email: 'ayse@def.com' },
    { id: 'C004', name: 'Fatma Şahin', phone: '0555 444 5566', company: 'GHI İnşaat', email: 'fatma@ghi.com' }
  ]);

  const [cargos, setCargos] = useState([
    { 
      id: 'OZR-2024-001', 
      vehicleId: 'V001',
      customerId: 'C001',
      from: 'İstanbul/Pendik', 
      to: 'Lefkoşa', 
      status: 'ship', 
      createdDate: '26 Ekim 2025',
      updates: [
        { status: 'picked', date: '26 Ekim, 09:00' },
        { status: 'mersin', date: '26 Ekim, 18:00' },
        { status: 'ship', date: '27 Ekim, 02:00' }
      ]
    },
    { 
      id: 'OZR-2024-002', 
      vehicleId: 'V002',
      customerId: 'C002',
      from: 'Ankara/Keçiören', 
      to: 'Girne', 
      status: 'customs', 
      createdDate: '25 Ekim 2025',
      updates: [
        { status: 'picked', date: '25 Ekim, 08:00' },
        { status: 'mersin', date: '25 Ekim, 17:00' },
        { status: 'ship', date: '26 Ekim, 01:00' },
        { status: 'kktc', date: '27 Ekim, 08:00' },
        { status: 'customs', date: '27 Ekim, 09:30' }
      ]
    }
  ]);

  const [activeTab, setActiveTab] = useState('cargos'); // 'cargos', 'vehicles', 'customers'
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showCargoForm, setShowCargoForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form States
  const [vehicleForm, setVehicleForm] = useState({ plate: '', driver: '', phone: '' });
  const [customerForm, setCustomerForm] = useState({ name: '', phone: '', company: '', email: '' });
  const [cargoForm, setCargoForm] = useState({ 
    vehicleId: '', 
    customerId: '', 
    from: '', 
    to: '' 
  });

  // Vehicle Functions
  const addVehicle = () => {
    if (!vehicleForm.plate || !vehicleForm.driver || !vehicleForm.phone) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }

    const newVehicle = {
      id: `V${String(vehicles.length + 1).padStart(3, '0')}`,
      ...vehicleForm,
      available: true
    };

    setVehicles([...vehicles, newVehicle]);
    setVehicleForm({ plate: '', driver: '', phone: '' });
    setShowVehicleForm(false);
  };

  const updateVehicle = () => {
    setVehicles(vehicles.map(v => v.id === editingItem.id ? { ...v, ...vehicleForm } : v));
    setEditingItem(null);
    setVehicleForm({ plate: '', driver: '', phone: '' });
    setShowVehicleForm(false);
  };

  const deleteVehicle = (id) => {
    if (window.confirm('Bu aracı silmek istediğinizden emin misiniz?')) {
      setVehicles(vehicles.filter(v => v.id !== id));
    }
  };

  // Customer Functions
  const addCustomer = () => {
    if (!customerForm.name || !customerForm.phone) {
      alert('Lütfen en az isim ve telefon girin!');
      return;
    }

    const newCustomer = {
      id: `C${String(customers.length + 1).padStart(3, '0')}`,
      ...customerForm
    };

    setCustomers([...customers, newCustomer]);
    setCustomerForm({ name: '', phone: '', company: '', email: '' });
    setShowCustomerForm(false);
  };

  const updateCustomer = () => {
    setCustomers(customers.map(c => c.id === editingItem.id ? { ...c, ...customerForm } : c));
    setEditingItem(null);
    setCustomerForm({ name: '', phone: '', company: '', email: '' });
    setShowCustomerForm(false);
  };

  const deleteCustomer = (id) => {
    if (window.confirm('Bu müşteriyi silmek istediğinizden emin misiniz?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  // Cargo Functions
  const addCargo = () => {
    if (!cargoForm.vehicleId || !cargoForm.customerId) {
      alert('Lütfen araç ve müşteri seçiniz!');
      return;
    }

    const now = new Date();
    const dateStr = `${now.getDate()} Ekim, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newCargo = {
      id: `OZR-2024-${String(cargos.length + 1).padStart(3, '0')}`,
      ...cargoForm,
      status: 'picked',
      createdDate: `${now.getDate()} Ekim 2025`,
      updates: [
        { status: 'picked', date: dateStr }
      ]
    };

    setCargos([...cargos, newCargo]);
    
    // Mark vehicle as unavailable
    setVehicles(vehicles.map(v => 
      v.id === cargoForm.vehicleId ? { ...v, available: false } : v
    ));

    setCargoForm({ vehicleId: '', customerId: '', from: '', to: '' });
    setShowCargoForm(false);
  };

  const updateCargoStatus = (cargoId, newStatus) => {
    setCargos(prevCargos => prevCargos.map(cargo => {
      if (cargo.id === cargoId) {
        const now = new Date();
        const dateStr = `${now.getDate()} Ekim, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        
        const newUpdates = [...cargo.updates];
        
        if (!newUpdates.find(u => u.status === newStatus)) {
          newUpdates.push({ status: newStatus, date: dateStr });
        }

        // If delivered, mark vehicle as available
        if (newStatus === 'delivered') {
          setVehicles(vehicles.map(v => 
            v.id === cargo.vehicleId ? { ...v, available: true } : v
          ));
        }
        
        return {
          ...cargo,
          status: newStatus,
          updates: newUpdates
        };
      }
      return cargo;
    }));
  };

  const deleteCargo = (id) => {
    if (window.confirm('Bu yükü silmek istediğinizden emin misiniz?')) {
      const cargo = cargos.find(c => c.id === id);
      if (cargo) {
        // Mark vehicle as available again
        setVehicles(vehicles.map(v => 
          v.id === cargo.vehicleId ? { ...v, available: true } : v
        ));
      }
      setCargos(cargos.filter(c => c.id !== id));
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      picked: 'bg-blue-500',
      mersin: 'bg-indigo-500',
      ship: 'bg-purple-500',
      kktc: 'bg-pink-500',
      customs: 'bg-orange-500',
      delivered: 'bg-green-500'
    };
    return colors[status] || 'bg-gray-300';
  };

  const getStatusBgColor = (status) => {
    const colors = {
      picked: 'bg-blue-50 border-blue-300',
      mersin: 'bg-indigo-50 border-indigo-300',
      ship: 'bg-purple-50 border-purple-300',
      kktc: 'bg-pink-50 border-pink-300',
      customs: 'bg-orange-50 border-orange-300',
      delivered: 'bg-green-50 border-green-300'
    };
    return colors[status] || 'bg-gray-50 border-gray-300';
  };

  const getVehicleName = (id) => vehicles.find(v => v.id === id)?.plate || 'Bilinmiyor';
  const getCustomerName = (id) => customers.find(c => c.id === id)?.name || 'Bilinmiyor';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold mb-2">🚛 ÖZARMAN YÖNETİM PANELİ</h1>
          <p className="text-blue-100">Araç, Müşteri ve Yük Yönetim Sistemi</p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Toplam Araç</div>
                <div className="text-3xl font-bold text-gray-800">{vehicles.length}</div>
                <div className="text-xs text-green-600 mt-1">
                  {vehicles.filter(v => v.available).length} Müsait
                </div>
              </div>
              <Truck className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Toplam Müşteri</div>
                <div className="text-3xl font-bold text-gray-800">{customers.length}</div>
              </div>
              <User className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Aktif Yük</div>
                <div className="text-3xl font-bold text-gray-800">
                  {cargos.filter(c => c.status !== 'delivered').length}
                </div>
              </div>
              <Package className="w-12 h-12 text-orange-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Teslim Edilen</div>
                <div className="text-3xl font-bold text-gray-800">
                  {cargos.filter(c => c.status === 'delivered').length}
                </div>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setActiveTab('cargos')}
            className={`px-6 py-3 rounded-t-xl font-semibold transition-all ${
              activeTab === 'cargos'
                ? 'bg-white text-blue-600 shadow-md'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            <Package className="w-5 h-5 inline mr-2" />
            Yükler
          </button>
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`px-6 py-3 rounded-t-xl font-semibold transition-all ${
              activeTab === 'vehicles'
                ? 'bg-white text-blue-600 shadow-md'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            <Truck className="w-5 h-5 inline mr-2" />
            Araçlar & Şoförler
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`px-6 py-3 rounded-t-xl font-semibold transition-all ${
              activeTab === 'customers'
                ? 'bg-white text-blue-600 shadow-md'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            <User className="w-5 h-5 inline mr-2" />
            Müşteriler
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-xl shadow-lg p-6 min-h-[600px]">
          
          {/* CARGOS TAB */}
          {activeTab === 'cargos' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Yük Yönetimi</h2>
                <button
                  onClick={() => {
                    setShowCargoForm(!showCargoForm);
                    setCargoForm({ vehicleId: '', customerId: '', from: '', to: '' });
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center font-semibold shadow-md"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Yeni Yük Ekle
                </button>
              </div>

              {/* Cargo Form */}
              {showCargoForm && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Yeni Yük Oluştur</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Araç Seç *</label>
                      <select
                        value={cargoForm.vehicleId}
                        onChange={(e) => setCargoForm({ ...cargoForm, vehicleId: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">Araç seçiniz...</option>
                        {vehicles.filter(v => v.available).map(v => (
                          <option key={v.id} value={v.id}>
                            {v.plate} - {v.driver}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Müşteri Seç *</label>
                      <select
                        value={cargoForm.customerId}
                        onChange={(e) => setCargoForm({ ...cargoForm, customerId: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">Müşteri seçiniz...</option>
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name} - {c.company}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nereden (Yükleme)</label>
                      <input
                        type="text"
                        placeholder="Örn: İstanbul/Pendik"
                        value={cargoForm.from}
                        onChange={(e) => setCargoForm({ ...cargoForm, from: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nereye (Teslim)</label>
                      <input
                        type="text"
                        placeholder="Örn: Lefkoşa"
                        value={cargoForm.to}
                        onChange={(e) => setCargoForm({ ...cargoForm, to: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 mt-4">
                    <button
                      onClick={() => {
                        setShowCargoForm(false);
                        setCargoForm({ vehicleId: '', customerId: '', from: '', to: '' });
                      }}
                      className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      İptal
                    </button>
                    <button
                      onClick={addCargo}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Yük Oluştur
                    </button>
                  </div>
                </div>
              )}

              {/* Cargos List */}
              <div className="space-y-4">
                {cargos.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Package className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p>Henüz yük eklenmemiş. Yukarıdan yeni yük ekleyin.</p>
                  </div>
                ) : (
                  cargos.map(cargo => {
                    const vehicle = vehicles.find(v => v.id === cargo.vehicleId);
                    const customer = customers.find(c => c.id === cargo.customerId);
                    const currentStatusIndex = statusSteps.findIndex(s => s.id === cargo.status);

                    return (
                      <div key={cargo.id} className={`${getStatusBgColor(cargo.status)} border-2 rounded-xl p-5`}>
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <h3 className="text-xl font-bold text-gray-800">{cargo.id}</h3>
                              <span className={`ml-3 px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(cargo.status)}`}>
                                {statusSteps.find(s => s.id === cargo.status)?.label}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Araç:</span>
                                <span className="ml-2 font-semibold text-gray-800">
                                  {vehicle?.plate} ({vehicle?.driver})
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">Müşteri:</span>
                                <span className="ml-2 font-semibold text-gray-800">
                                  {customer?.name} ({customer?.company})
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">Nereden:</span>
                                <span className="ml-2 font-semibold text-gray-800">{cargo.from || '-'}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Nereye:</span>
                                <span className="ml-2 font-semibold text-gray-800">{cargo.to || '-'}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Oluşturulma:</span>
                                <span className="ml-2 font-semibold text-gray-800">{cargo.createdDate}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => deleteCargo(cargo.id)}
                            className="ml-4 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                            title="Yükü Sil"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Status Update Buttons */}
                        <div className="border-t-2 border-gray-200 pt-4 mt-4">
                          <div className="text-sm font-semibold text-gray-700 mb-3">Durum Güncelleme:</div>
                          <div className="flex flex-wrap gap-2">
                            {statusSteps.map((step, index) => {
                              const isCurrentOrPast = index <= currentStatusIndex;
                              const isNext = index === currentStatusIndex + 1;
                              
                              return (
                                <button
                                  key={step.id}
                                  onClick={() => updateCargoStatus(cargo.id, step.id)}
                                  disabled={index > currentStatusIndex + 1}
                                  className={`
                                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                                    ${isCurrentOrPast ? getStatusColor(step.id) + ' text-white' : ''}
                                    ${isNext ? 'bg-blue-600 text-white hover:bg-blue-700 ring-2 ring-blue-300 animate-pulse' : ''}
                                    ${index > currentStatusIndex + 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : ''}
                                    ${!isCurrentOrPast && !isNext ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' : ''}
                                  `}
                                >
                                  {step.label}
                                  {isCurrentOrPast && ' ✓'}
                                  {isNext && ' ▶'}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* VEHICLES TAB */}
          {activeTab === 'vehicles' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Araç & Şoför Yönetimi</h2>
                <button
                  onClick={() => {
                    setShowVehicleForm(!showVehicleForm);
                    setEditingItem(null);
                    setVehicleForm({ plate: '', driver: '', phone: '' });
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center font-semibold shadow-md"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Yeni Araç Ekle
                </button>
              </div>

              {/* Vehicle Form */}
              {showVehicleForm && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    {editingItem ? 'Araç Düzenle' : 'Yeni Araç Ekle'}
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Plaka *</label>
                      <input
                        type="text"
                        placeholder="Örn: 33 ABC 123"
                        value={vehicleForm.plate}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, plate: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Şoför Adı *</label>
                      <input
                        type="text"
                        placeholder="Örn: Mehmet Yılmaz"
                        value={vehicleForm.driver}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, driver: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon *</label>
                      <input
                        type="text"
                        placeholder="Örn: 0542 111 2233"
                        value={vehicleForm.phone}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, phone: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3 mt-4">
                    <button
                      onClick={() => {
                        setShowVehicleForm(false);
                        setEditingItem(null);
                        setVehicleForm({ plate: '', driver: '', phone: '' });
                      }}
                      className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      İptal
                    </button>
                    <button
                      onClick={editingItem ? updateVehicle : addVehicle}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {editingItem ? 'Güncelle' : 'Kaydet'}
                    </button>
                  </div>
                </div>
              )}

              {/* Vehicles List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicles.map(vehicle => (
                  <div key={vehicle.id} className={`border-2 rounded-xl p-5 ${vehicle.available ? 'bg-green-50 border-green-300' : 'bg-orange-50 border-orange-300'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <Truck className="w-6 h-6 text-gray-600 mr-2" />
                          <h3 className="text-xl font-bold text-gray-800">{vehicle.plate}</h3>
                          <span className={`ml-3 px-3 py-1 rounded-full text-xs font-semibold ${vehicle.available ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}>
                            {vehicle.available ? 'Müsait' : 'Yolda'}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm">
                          <div>
                            <span className="text-gray-600">Şoför:</span>
                            <span className="ml-2 font-semibold text-gray-800">{vehicle.driver}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Telefon:</span>
                            <span className="ml-2 font-semibold text-gray-800">{vehicle.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setEditingItem(vehicle);
                            setVehicleForm({ plate: vehicle.plate, driver: vehicle.driver, phone: vehicle.phone });
                            setShowVehicleForm(true);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                          title="Düzenle"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteVehicle(vehicle.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                          title="Sil"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CUSTOMERS TAB */}
          {activeTab === 'customers' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Müşteri Yönetimi</h2>
                <button
                  onClick={() => {
                    setShowCustomerForm(!showCustomerForm);
                    setEditingItem(null);
                    setCustomerForm({ name: '', phone: '', company: '', email: '' });
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center font-semibold shadow-md"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Yeni Müşteri Ekle
                </button>
              </div>

              {/* Customer Form */}
              {showCustomerForm && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    {editingItem ? 'Müşteri Düzenle' : 'Yeni Müşteri Ekle'}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Müşteri Adı *</label>
                      <input
                        type="text"
                        placeholder="Örn: Ahmet Yılmaz"
                        value={customerForm.name}
                        onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon *</label>
                      <input
                        type="text"
                        placeholder="Örn: 0542 111 2233"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Firma Adı</label>
                      <input
                        type="text"
                        placeholder="Örn: ABC Lojistik"
                        value={customerForm.company}
                        onChange={(e) => setCustomerForm({ ...customerForm, company: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">E-posta</label>
                      <input
                        type="email"
                        placeholder="Örn: ahmet@abc.com"
                        value={customerForm.email}
                        onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3 mt-4">
                    <button
                      onClick={() => {
                        setShowCustomerForm(false);
                        setEditingItem(null);
                        setCustomerForm({ name: '', phone: '', company: '', email: '' });
                      }}
                      className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      İptal
                    </button>
                    <button
                      onClick={editingItem ? updateCustomer : addCustomer}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {editingItem ? 'Güncelle' : 'Kaydet'}
                    </button>
                  </div>
                </div>
              )}

              {/* Customers List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customers.map(customer => (
                  <div key={customer.id} className="bg-purple-50 border-2 border-purple-300 rounded-xl p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <User className="w-6 h-6 text-purple-600 mr-2" />
                          <h3 className="text-xl font-bold text-gray-800">{customer.name}</h3>
                        </div>
                        <div className="space-y-1 text-sm">
                          <div>
                            <span className="text-gray-600">Firma:</span>
                            <span className="ml-2 font-semibold text-gray-800">{customer.company || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Telefon:</span>
                            <span className="ml-2 font-semibold text-gray-800">{customer.phone}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">E-posta:</span>
                            <span className="ml-2 font-semibold text-gray-800">{customer.email || '-'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setEditingItem(customer);
                            setCustomerForm({ 
                              name: customer.name, 
                              phone: customer.phone, 
                              company: customer.company, 
                              email: customer.email 
                            });
                            setShowCustomerForm(true);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                          title="Düzenle"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteCustomer(customer.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                          title="Sil"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OzarmanAdminPanel;