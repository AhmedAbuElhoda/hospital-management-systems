import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Package, 
  ShoppingCart, 
  Users, 
  FileText, 
  Activity, 
  Search, 
  Plus, 
  Edit3, 
  Trash2,
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
  Stethoscope,
  TestTube,
  Scan
} from 'lucide-react';

const HospitalManagementSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample data states
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Paracetamol 500mg', category: 'Medicine', quantity: 500, minStock: 100, price: 0.5, supplier: 'PharmaCorp' },
    { id: 2, name: 'Surgical Gloves', category: 'Equipment', quantity: 200, minStock: 50, price: 2.0, supplier: 'MedSupply' },
    { id: 3, name: 'X-Ray Film', category: 'Radiology', quantity: 150, minStock: 30, price: 15.0, supplier: 'RadiTech' },
    { id: 4, name: 'Blood Test Kit', category: 'Laboratory', quantity: 75, minStock: 20, price: 25.0, supplier: 'LabEquip' }
  ]);

  const [purchases, setPurchases] = useState([
    { id: 1, item: 'Paracetamol 500mg', quantity: 1000, cost: 500, supplier: 'PharmaCorp', date: '2024-01-15', status: 'Delivered' },
    { id: 2, item: 'Surgical Gloves', quantity: 500, cost: 1000, supplier: 'MedSupply', date: '2024-01-20', status: 'Pending' }
  ]);

  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Smith', doctor: 'Dr. Johnson', department: 'Cardiology', date: '2024-01-25', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, patient: 'Sarah Wilson', doctor: 'Dr. Brown', department: 'Neurology', date: '2024-01-26', time: '2:30 PM', status: 'Completed' }
  ]);

  const [labTests, setLabTests] = useState([
    { id: 1, patient: 'John Smith', test: 'Complete Blood Count', status: 'Completed', date: '2024-01-20', result: 'Normal', technician: 'Lab Tech 1' },
    { id: 2, patient: 'Sarah Wilson', test: 'Liver Function Test', status: 'In Progress', date: '2024-01-25', result: 'Pending', technician: 'Lab Tech 2' }
  ]);

  const [radiologyScans, setRadiologyScans] = useState([
    { id: 1, patient: 'John Smith', scan: 'Chest X-Ray', status: 'Completed', date: '2024-01-22', result: 'Clear', radiologist: 'Dr. Smith' },
    { id: 2, patient: 'Mike Johnson', scan: 'MRI Brain', status: 'Scheduled', date: '2024-01-28', result: 'Pending', radiologist: 'Dr. Davis' }
  ]);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  // Dashboard Statistics
  const stats = {
    totalInventory: inventory.length,
    lowStock: inventory.filter(item => item.quantity <= item.minStock).length,
    pendingPurchases: purchases.filter(p => p.status === 'Pending').length,
    todayAppointments: appointments.filter(a => a.date === '2024-01-25').length,
    pendingLabTests: labTests.filter(t => t.status === 'In Progress').length,
    scheduledScans: radiologyScans.filter(s => s.status === 'Scheduled').length
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Total Inventory Items</p>
              <p className="text-3xl font-bold text-blue-900">{stats.totalInventory}</p>
            </div>
            <Package className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Low Stock Alerts</p>
              <p className="text-3xl font-bold text-red-900">{stats.lowStock}</p>
            </div>
            <AlertCircle className="h-12 w-12 text-red-500" />
          </div>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">Pending Purchases</p>
              <p className="text-3xl font-bold text-yellow-900">{stats.pendingPurchases}</p>
            </div>
            <ShoppingCart className="h-12 w-12 text-yellow-500" />
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Today's Appointments</p>
              <p className="text-3xl font-bold text-green-900">{stats.todayAppointments}</p>
            </div>
            <Calendar className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Pending Lab Tests</p>
              <p className="text-3xl font-bold text-purple-900">{stats.pendingLabTests}</p>
            </div>
            <TestTube className="h-12 w-12 text-purple-500" />
          </div>
        </div>

        <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-600 text-sm font-medium">Scheduled Scans</p>
              <p className="text-3xl font-bold text-indigo-900">{stats.scheduledScans}</p>
            </div>
            <Scan className="h-12 w-12 text-indigo-500" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-sm">Lab test completed for John Smith</span>
            <span className="text-xs text-gray-500 ml-auto">2 hrs ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
            <Clock className="h-5 w-5 text-yellow-500" />
            <span className="text-sm">New appointment scheduled with Dr. Johnson</span>
            <span className="text-xs text-gray-500 ml-auto">4 hrs ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-sm">Low stock alert: Surgical Gloves</span>
            <span className="text-xs text-gray-500 ml-auto">6 hrs ago</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
        <button 
          onClick={() => openModal('inventory')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Item</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Min Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{item.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.minStock}</td>
                  <td className="px-6 py-4 whitespace-nowrap">${item.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.supplier}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.quantity <= item.minStock 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {item.quantity <= item.minStock ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPurchases = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Purchase Management</h2>
        <button 
          onClick={() => openModal('purchase')}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-700"
        >
          <Plus className="h-4 w-4" />
          <span>New Purchase</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {purchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{purchase.item}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{purchase.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap">${purchase.cost}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{purchase.supplier}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{purchase.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      purchase.status === 'Delivered' 
                        ? 'bg-green-100 text-green-800' 
                        : purchase.status === 'Pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {purchase.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Clinic Appointments</h2>
        <button 
          onClick={() => openModal('appointment')}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-700"
        >
          <Plus className="h-4 w-4" />
          <span>Book Appointment</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{appointment.patient}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.doctor}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{appointment.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      appointment.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : appointment.status === 'Scheduled'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderLaboratory = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Laboratory Department</h2>
        <button 
          onClick={() => openModal('lab')}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          <span>New Lab Test</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Result</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Technician</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {labTests.map((test) => (
                <tr key={test.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{test.patient}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{test.test}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{test.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      test.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : test.status === 'In Progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {test.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{test.result}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{test.technician}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRadiology = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Radiology Department</h2>
        <button 
          onClick={() => openModal('radiology')}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-teal-700"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Scan</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scan Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Result</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Radiologist</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {radiologyScans.map((scan) => (
                <tr key={scan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{scan.patient}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{scan.scan}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{scan.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      scan.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : scan.status === 'Scheduled'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {scan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{scan.result}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{scan.radiologist}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">
              {modalType === 'inventory' && 'Add Inventory Item'}
              {modalType === 'purchase' && 'New Purchase Order'}
              {modalType === 'appointment' && 'Book Appointment'}
              {modalType === 'lab' && 'New Lab Test'}
              {modalType === 'radiology' && 'Schedule Scan'}
            </h3>
            <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
              ×
            </button>
          </div>
          
          <form className="space-y-4">
            {modalType === 'inventory' && (
              <>
                <input type="text" placeholder="Item Name" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Category</option>
                  <option>Medicine</option>
                  <option>Equipment</option>
                  <option>Laboratory</option>
                  <option>Radiology</option>
                </select>
                <input type="number" placeholder="Quantity" className="w-full p-2 border rounded" />
                <input type="number" placeholder="Minimum Stock" className="w-full p-2 border rounded" />
                <input type="number" placeholder="Price" className="w-full p-2 border rounded" />
                <input type="text" placeholder="Supplier" className="w-full p-2 border rounded" />
              </>
            )}
            
            {modalType === 'appointment' && (
              <>
                <input type="text" placeholder="Patient Name" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Doctor</option>
                  <option>Dr. Johnson</option>
                  <option>Dr. Brown</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Davis</option>
                </select>
                <select className="w-full p-2 border rounded">
                  <option>Select Department</option>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>Pediatrics</option>
                </select>
                <input type="date" className="w-full p-2 border rounded" />
                <input type="time" className="w-full p-2 border rounded" />
              </>
            )}

            {modalType === 'purchase' && (
              <>
                <select className="w-full p-2 border rounded">
                  <option>Select Item</option>
                  {inventory.map(item => (
                    <option key={item.id} value={item.name}>{item.name}</option>
                  ))}
                </select>
                <input type="number" placeholder="Quantity" className="w-full p-2 border rounded" />
                <input type="number" placeholder="Unit Cost" className="w-full p-2 border rounded" />
                <input type="text" placeholder="Supplier" className="w-full p-2 border rounded" />
                <input type="date" className="w-full p-2 border rounded" />
              </>
            )}

            {modalType === 'lab' && (
              <>
                <input type="text" placeholder="Patient Name" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Test</option>
                  <option>Complete Blood Count</option>
                  <option>Liver Function Test</option>
                  <option>Kidney Function Test</option>
                  <option>Lipid Profile</option>
                  <option>Thyroid Function Test</option>
                </select>
                <input type="date" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Technician</option>
                  <option>Lab Tech 1</option>
                  <option>Lab Tech 2</option>
                  <option>Lab Tech 3</option>
                </select>
                <textarea placeholder="Special Instructions" className="w-full p-2 border rounded" rows="3"></textarea>
              </>
            )}

            {modalType === 'radiology' && (
              <>
                <input type="text" placeholder="Patient Name" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Scan Type</option>
                  <option>X-Ray</option>
                  <option>CT Scan</option>
                  <option>MRI</option>
                  <option>Ultrasound</option>
                  <option>Mammography</option>
                </select>
                <select className="w-full p-2 border rounded">
                  <option>Select Body Part</option>
                  <option>Chest</option>
                  <option>Brain</option>
                  <option>Abdomen</option>
                  <option>Spine</option>
                  <option>Extremities</option>
                </select>
                <input type="date" className="w-full p-2 border rounded" />
                <input type="time" className="w-full p-2 border rounded" />
                <select className="w-full p-2 border rounded">
                  <option>Select Radiologist</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Davis</option>
                  <option>Dr. Wilson</option>
                </select>
                <textarea placeholder="Clinical Notes" className="w-full p-2 border rounded" rows="3"></textarea>
              </>
            )}

            <div className="flex space-x-3 pt-4">
              <button 
                type="button" 
                onClick={closeModal}
                className="flex-1 px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'purchases', label: 'Purchases', icon: ShoppingCart },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'laboratory', label: 'Laboratory', icon: TestTube },
    { id: 'radiology', label: 'Radiology', icon: Scan },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Stethoscope className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Hospital Management System</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">A</span>
                </div>
                <span className="text-sm font-medium text-gray-700">Admin User</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="mt-8">
            <div className="px-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeTab === item.id 
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'inventory' && renderInventory()}
            {activeTab === 'purchases' && renderPurchases()}
            {activeTab === 'appointments' && renderAppointments()}
            {activeTab === 'laboratory' && renderLaboratory()}
            {activeTab === 'radiology' && renderRadiology()}
          </div>
        </main>
      </div>

      {/* Modal */}
      {renderModal()}
    </div>
  );
};

export default HospitalManagementSystem;