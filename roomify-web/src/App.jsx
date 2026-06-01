import { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  LayoutDashboard, CalendarCheck, Bed, MessageSquare, PaintBucket, Archive, CalendarDays, DollarSign, Star, ConciergeBell, Search, Bell, Thermometer, Droplets, ShieldAlert, Power, Unlock, MapPin, Users, Wind, Cpu, Wifi, Tv, X, Plus, Check, ArrowLeft, Save, ChevronDown, ChevronUp, MoreVertical, Printer, Calendar as CalendarIcon, User, CreditCard, ChevronLeft, Coffee, Activity, ShoppingBag, LogIn, LogOut, Eye, Edit, Sparkles, Briefcase, Lock, Sun, Waves, Box, FileText, Download, CornerUpLeft, MoreHorizontal,
  Settings as SettingsIcon, Moon, Globe, Shield
} from 'lucide-react'

import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js'
import { Doughnut, Bar, Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement, Filler)

const themeColor = 'bg-[#eaff96]' 
const activeText = 'text-gray-900 font-bold'
const inactiveText = 'text-gray-500 hover:bg-gray-50'

// ==========================================
// 1. MODULE: REVIEWS (GIAO DIỆN MỚI THEO DESIGN)
// ==========================================
const ReviewsView = () => {
  const reviewsData = [
    { id: 1, name: 'Raiders Kae', avatar: 'https://i.pravatar.cc/150?u=1', spent: '$2,967.00', date: '20/12/2026', rate: 4.9, text: 'I was really let down by my stay at this hotel. The room...' },
    { id: 2, name: 'Jassy Mac', avatar: 'https://i.pravatar.cc/150?u=2', spent: '$7,291.00', date: '19/12/2026', rate: 4.4, text: 'The room was nothing like I expected - it felt old, wasn\'t cl...' },
    { id: 3, name: 'Macculam Brad', avatar: 'https://i.pravatar.cc/150?u=3', spent: '$768.00', date: '18/12/2026', rate: 4.4, text: 'The air conditioning barely did its job, so it was pretty unco...' },
    { id: 4, name: 'Jhoney Cark', avatar: 'https://i.pravatar.cc/150?u=4', spent: '$3,648.00', date: '17/12/2026', rate: 4.4, text: 'It felt old, wasn\'t cleaned well, and had this weird smell that j...' },
    { id: 5, name: 'Jhon Brak', avatar: 'https://i.pravatar.cc/150?u=5', spent: '$8,343.00', date: '16/12/2026', rate: 4.1, text: 'Nothing like I expected - it felt old, wasn\'t cleaned well, and...' },
    { id: 6, name: 'Red Alone', avatar: 'https://i.pravatar.cc/150?u=6', spent: '$5,799.00', date: '15/12/2026', rate: 3.9, text: 'Room was nothing like I expected - it felt old, wasn\'t cleaned...' },
  ]

  return (
    <div className="animate-fade-in space-y-6 pb-10 custom-scrollbar h-[85vh] overflow-y-auto pr-2">
      {/* Top Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gray-800 text-white rounded-xl"><Users size={24}/></div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">Overview & Reviews <Star size={20} className="text-gray-300"/></h2>
          <p className="text-xs font-medium text-gray-400">Auto-updates in 2 min</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-gray-500 mb-1">Review Rating</p>
            <h3 className="text-4xl font-black text-gray-800 mb-2">4.5</h3>
            <p className="text-xs font-bold text-green-600">▲ 2.5% <span className="text-gray-400 font-medium">vs last week</span></p>
          </div>
          <div className="relative w-20 h-20 rounded-full border-8 border-green-500 border-r-gray-100 transform -rotate-45"></div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-gray-500 mb-1">All Feedback</p>
            <h3 className="text-4xl font-black text-gray-800 mb-2">654</h3>
            <p className="text-xs font-bold text-green-600">▲ 7.9% <span className="text-gray-400 font-medium">vs last week</span></p>
          </div>
          <div className="flex items-end gap-2 h-16">
            <div className="w-3 h-8 bg-green-200 rounded-sm"></div>
            <div className="w-3 h-12 bg-green-300 rounded-sm"></div>
            <div className="w-3 h-16 bg-green-500 rounded-sm"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-xs font-bold text-gray-500 mb-4">Avg. Satisfaction</p>
          <div className="flex w-full h-3 rounded-full overflow-hidden mb-3">
            <div className="bg-red-400 w-[5%] hover:brightness-110 cursor-pointer transition"></div>
            <div className="bg-purple-300 w-[20%] hover:brightness-110 cursor-pointer transition"></div>
            <div className="bg-green-500 w-[75%] hover:brightness-110 cursor-pointer transition"></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold text-gray-400">
            <span className="text-red-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-red-400"></span> 5%</span>
            <span className="text-purple-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-purple-400"></span> 20%</span>
            <span className="text-green-500 flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-green-500"></span> 75%</span>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        {/* Filters & Actions */}
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white">
          <div className="flex gap-3">
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 outline-none cursor-pointer"><option>All Staff</option></select>
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 outline-none cursor-pointer"><option>Action</option></select>
          </div>
          <div className="flex gap-3 items-center">
            <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} /><input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-gray-50 border border-transparent rounded-lg text-sm outline-none focus:bg-white focus:border-gray-200 transition w-48" /></div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition"><FileText size={16}/> Export PDF</button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition"><Download size={16}/> Export Excel</button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-xs text-gray-400 font-bold bg-white border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 w-10"><input type="checkbox" className="rounded border-gray-300 text-green-500 focus:ring-green-500"/></th>
                <th className="px-6 py-4">Name of review</th>
                <th className="px-6 py-4">Total spent</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Rate</th>
                <th className="px-6 py-4">Review</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-600 font-medium">
              {reviewsData.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4"><input type="checkbox" className="rounded border-gray-300 text-green-500 focus:ring-green-500 cursor-pointer"/></td>
                  <td className="px-6 py-4 flex items-center gap-3"><img src={review.avatar} className="w-8 h-8 rounded-full object-cover" alt="avatar"/><span className="font-bold text-gray-800">{review.name}</span></td>
                  <td className="px-6 py-4">{review.spent}</td>
                  <td className="px-6 py-4">{review.date}</td>
                  <td className="px-6 py-4"><span className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400"/> <span className="font-bold text-gray-800">{review.rate}</span> <span className="text-xs text-gray-400">Out of 5</span></span></td>
                  <td className="px-6 py-4 truncate max-w-[250px] text-gray-500">{review.text}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 transition"><CornerUpLeft size={14}/> Reply Review</button>
                      <button className="p-1.5 text-gray-400 hover:text-gray-800 rounded-md transition"><MoreHorizontal size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex justify-center items-center gap-2 text-sm font-bold text-gray-500 bg-white">
          <button className="flex items-center gap-1 px-3 py-1 hover:text-gray-800 transition"><ArrowLeft size={14}/> Previous</button>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg bg-green-600 text-white flex items-center justify-center shadow-sm">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">2</button>
            <span className="px-2 text-gray-300">...</span>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">10</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">12</button>
          </div>
          <button className="flex items-center gap-1 px-3 py-1 hover:text-gray-800 transition">Next <ChevronRight size={14}/></button>
        </div>
      </div>
    </div>
  )
}

function ChevronRight(props) { return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg> }

// 1. THÊM HÀM TỰ ĐỘNG TÍNH TOÁN TRẠNG THÁI THEO NGÀY HIỆN TẠI
const getDynamicStatus = (res) => {
  if (res.status === 'Departed') return 'Departed'; // Nếu đã bấm nút Checkout rồi thì giữ nguyên
  
  // Lấy ngày hôm nay theo định dạng YYYY-MM-DD để so sánh chuỗi cực chính xác
  const todayStr = new Date().toISOString().slice(0, 10); 
  const checkIn = res.check_in;
  const checkOut = res.check_out;

  if (todayStr < checkIn) {
    return 'Upcoming'; // Khách đặt phòng trong tương lai
  } else if (todayStr >= checkIn && todayStr <= checkOut) {
    return 'In house'; // Hôm nay khách đang ở tại khách sạn
  } else {
    return 'Overdue'; // Quá hạn đặt nhưng chưa bấm nút trả phòng
  }
};

// 2. CẬP NHẬT MÀU SẮC CHO CÁC TRẠNG THÁI MỚI CHUẨN ĐỒ HỌA
const getStatusStyle = (status) => {
  switch(status) {
    case 'In house': return 'text-blue-600 bg-blue-50'
    case 'Departed': return 'text-pink-600 bg-pink-50'
    case 'Upcoming': return 'text-amber-600 bg-amber-50'  // Màu vàng cam thanh lịch cho tương lai
    case 'Overdue': return 'text-red-600 bg-red-50'      // Màu đỏ cảnh báo cho việc quên checkout
    case 'Canceled': return 'text-red-600 bg-red-50'
    default: return 'text-gray-600 bg-gray-50'
  }
}


const ALL_AMENITIES = ['Shower', 'Safe Box', 'Luggage', 'Concierge', 'Morning Sunlight', 'Sea View', 'Refrigerator', 'Air Conditioner', 'TV Cable', 'Internet']

// ==========================================
// 1. MODULE: DASHBOARD (ĐÃ MỞ RỘNG IOT & THỐNG KÊ THEO DESIGN MỚI)
// ==========================================
const DashboardView = ({ onNewBooking, roomsData, bookingsData, customConfigs }) => {
  const totalBookingsCount = bookingsData.length
  const inHouseCount = bookingsData.filter(b => b.status === 'In house').length
  const departedCount = bookingsData.filter(b => b.status === 'Departed').length
  const reservedRoomsCount = Object.values(customConfigs).filter(c => c.reservationStatus === 'Reserved').length
  const availableRoomsCount = Math.max(0, 200 - reservedRoomsCount)

  const validRooms = roomsData.filter(r => r.Temperature > 0)
  const avgTemperature = validRooms.length ? validRooms.reduce((acc, curr) => acc + curr.Temperature, 0) / validRooms.length : 0
  const avgHumidity = validRooms.length ? validRooms.reduce((acc, curr) => acc + curr.Humidity, 0) / validRooms.length : 0
  const activeSmokeAlerts = roomsData.filter(r => r.Smoke > 100)

  // Data cho Biểu đồ Đặt phòng (Bar Chart)
  const chartDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  const newBookingStats = [12, 18, 15, 22, 0, 0, 0] 
  const checkInStats = [8, 14, 10, 15, 0, 0, 0]
  const checkOutStats = [5, 8, 7, 11, 0, 0, 0]
  const currentDayOfWeek = new Date().getDay()
  const targetIndex = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1
  newBookingStats[targetIndex] = totalBookingsCount
  checkInStats[targetIndex] = inHouseCount
  checkOutStats[targetIndex] = departedCount

  const barData = {
    labels: chartDays,
    datasets: [
      { label: 'New Booking', data: newBookingStats, backgroundColor: '#fde047', borderRadius: 4, barPercentage: 0.6 },
      { label: 'Check In', data: checkInStats, backgroundColor: '#38bdf8', borderRadius: 4, barPercentage: 0.6 },
      { label: 'Check Out', data: checkOutStats, backgroundColor: '#f472b6', borderRadius: 4, barPercentage: 0.6 }
    ]
  }

  // Data MỚI cho Biểu đồ IOT (Line/Area Chart mô phỏng Hình 3)
  const iotTrendData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Hiện tại'],
    datasets: [
      {
        label: 'Nhiệt độ (°C)',
        data: [22, 21.5, 23, 26, 25.5, 24, avgTemperature || 23.3],
        borderColor: '#f97316', backgroundColor: 'rgba(249, 115, 22, 0.15)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3
      },
      {
        label: 'Độ ẩm (%)',
        data: [60, 62, 58, 50, 52, 55, avgHumidity || 59.3],
        borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.15)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3
      }
    ]
  }

  const calendarDays = [25, 26, 27, 28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3, 4, 5]

  return (
    <div className="animate-fade-in space-y-6 pb-10 custom-scrollbar h-[85vh] overflow-y-auto pr-2">
      <div className="flex justify-between items-center mb-2">
        <div><p className="text-xs text-gray-500 font-medium">Home</p><h2 className="text-2xl font-bold text-gray-800">Dai Hotel Command Center</h2></div>
        <button onClick={onNewBooking} className="bg-[#eaff96] px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:brightness-95 transition shadow-sm"><Plus size={18}/> Create new booking</button>
      </div>

      {/* TỔNG QUAN KHÁCH SẠN */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600"><CalendarIcon size={24}/></div>
          <div><p className="text-xs font-bold text-gray-400 uppercase">Total Booking</p><h3 className="text-2xl font-black text-gray-800">{totalBookingsCount}</h3></div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600"><Bed size={24}/></div>
          <div><p className="text-xs font-bold text-gray-400 uppercase">Available Room</p><h3 className="text-2xl font-black text-gray-800">{availableRoomsCount}</h3></div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500"><LogIn size={24}/></div>
          <div><p className="text-xs font-bold text-gray-400 uppercase">Active In House</p><h3 className="text-2xl font-black text-gray-800">{inHouseCount}</h3></div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-pink-500"><LogOut size={24}/></div>
          <div><p className="text-xs font-bold text-gray-400 uppercase">Checked Out</p><h3 className="text-2xl font-black text-gray-800">{departedCount}</h3></div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6"><h3 className="text-lg font-bold text-gray-800">Reservation Stats</h3><MoreVertical size={18} className="text-gray-400 cursor-pointer"/></div>
          <div className="h-56 mb-4"><Bar data={barData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100, ticks: { stepSize: 20 }, grid: { color: '#f3f4f6' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false } } }} /></div>
          <div className="flex justify-center gap-6 text-xs font-bold text-gray-600"><div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-[#fde047]"></span>New Booking</div><div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-[#38bdf8]"></span>Check In</div><div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-[#f472b6]"></span>Check Out</div></div>
        </div>
        
        {/* ========================================================= */}
        {/* KHU VỰC IOT MỞ RỘNG (DỰA THEO HÌNH 2 & 3) */}
        {/* ========================================================= */}
        <div className="col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Cpu size={20} className="animate-pulse"/></div>
              <div><h3 className="text-lg font-black text-gray-800 tracking-wide">Smart IoT Building Metrics</h3><p className="text-xs text-gray-500 font-medium">Real-time synchronization</p></div>
            </div>
            <button className="flex items-center gap-2 text-xs font-bold border border-gray-200 px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50"><Download size={14}/> Export Data</button>
          </div>

          {/* 4 Chỉ số Card (Lấy cảm hứng từ Hình 2 & 3) */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 p-4 rounded-xl">
              <div className="flex justify-between items-start mb-2"><div className="p-1.5 bg-orange-100 text-orange-600 rounded-md"><Thermometer size={16}/></div><span className="text-[10px] font-bold text-orange-500 bg-white px-2 py-0.5 rounded-full border border-orange-100 shadow-sm">AVG</span></div>
              <h4 className="text-2xl font-black text-gray-800">{avgTemperature.toFixed(1)}<span className="text-sm text-gray-500 font-medium">°C</span></h4>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Temperature</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-4 rounded-xl">
              <div className="flex justify-between items-start mb-2"><div className="p-1.5 bg-blue-100 text-blue-600 rounded-md"><Droplets size={16}/></div><span className="text-[10px] font-bold text-blue-500 bg-white px-2 py-0.5 rounded-full border border-blue-100 shadow-sm">AVG</span></div>
              <h4 className="text-2xl font-black text-gray-800">{avgHumidity.toFixed(1)}<span className="text-sm text-gray-500 font-medium">%</span></h4>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Humidity</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white border border-green-100 p-4 rounded-xl">
              <div className="flex justify-between items-start mb-2"><div className="p-1.5 bg-green-100 text-green-600 rounded-md"><Wind size={16}/></div><span className="text-[10px] font-bold text-green-500 bg-white px-2 py-0.5 rounded-full border border-green-100 shadow-sm">GOOD</span></div>
              <h4 className="text-2xl font-black text-gray-800">42<span className="text-sm text-gray-500 font-medium"> AQI</span></h4>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Air Quality</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-4 rounded-xl">
              <div className="flex justify-between items-start mb-2"><div className="p-1.5 bg-purple-100 text-purple-600 rounded-md"><Power size={16}/></div><span className="text-[10px] font-bold text-purple-500 bg-white px-2 py-0.5 rounded-full border border-purple-100 shadow-sm">LIVE</span></div>
              <h4 className="text-2xl font-black text-gray-800">278<span className="text-sm text-gray-500 font-medium"> kWh</span></h4>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Energy Usage</p>
            </div>
          </div>

          {/* Chia Đôi: Biểu đồ Trend và Cảnh báo */}
          <div className="grid grid-cols-2 gap-6 flex-1">
            {/* Biểu đồ Trend (Giống Hình 3) */}
            <div className="flex flex-col">
              <h4 className="text-sm font-bold text-gray-800 mb-4">Climate Trends (24h)</h4>
              <div className="flex-1 min-h-[150px]">
                <Line 
                  data={iotTrendData} 
                  options={{ 
                    responsive: true, maintainAspectRatio: false, 
                    plugins: { legend: { display: false } },
                    scales: { x: { grid: { display: false }, ticks: { font: { size: 10 } } }, y: { border: { display: false }, ticks: { font: { size: 10 } } } }
                  }} 
                />
              </div>
            </div>

            {/* Bảng Cảnh báo Mức độ cao (Giống Alerts Raised Hình 3) */}
            <div className="flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-gray-800">Alerts Raised</h4>
                <span className="text-[10px] bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><ShieldAlert size={12}/> {activeSmokeAlerts.length} Active</span>
              </div>
              <div className="bg-red-50/50 rounded-xl border border-red-100 overflow-hidden flex-1 flex flex-col">
                <table className="w-full text-left text-xs">
                  <thead className="bg-red-100/50 text-red-800 font-bold">
                    <tr><th className="p-2 pl-4">Room</th><th className="p-2">Type</th><th className="p-2 text-right pr-4">Time</th></tr>
                  </thead>
                  <tbody className="divide-y divide-red-100/50 font-medium text-gray-700">
                    {activeSmokeAlerts.length === 0 ? (
                      <tr><td colSpan="3" className="p-4 text-center text-gray-500 italic"><div className="flex flex-col items-center gap-2"><Check size={24} className="text-green-400"/> All 200 Rooms Safe</div></td></tr>
                    ) : (
                      activeSmokeAlerts.map((alert, idx) => (
                        <tr key={idx} className="hover:bg-white transition-colors">
                          <td className="p-2 pl-4 font-bold text-red-600">#{alert.RoomNumber.replace('room','')}</td>
                          <td className="p-2">Smoke Detect</td>
                          <td className="p-2 text-right pr-4 text-gray-400">Just now</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

// ==========================================
// 2. MODULE: ROOMS & SMART IOT (ĐÃ LÀM LẠI THEO DESIGN)
// ==========================================
const getAmenityIcon = (name) => {
  switch(name) {
    case 'Shower': return <Droplets size={14}/>;
    case 'Safe Box': return <Lock size={14}/>;
    case 'Luggage': return <Briefcase size={14}/>;
    case 'Concierge': return <ConciergeBell size={14}/>;
    case 'Morning Sunlight': return <Sun size={14}/>;
    case 'Sea View': return <Waves size={14}/>;
    case 'Refrigerator': return <Box size={14}/>; 
    case 'Air Conditioner': return <Wind size={14}/>;
    case 'TV Cable': return <Tv size={14}/>;
    case 'Internet': return <Wifi size={14}/>;
    default: return <Check size={14}/>;
  }
}

const RoomsMergedIoTView = ({ rooms, bookings, sendCommand, customConfigs, updateCustomConfig }) => {
  const [selectedRoomNum, setSelectedRoomNum] = useState(null)
  const [filterType, setFilterType] = useState('All Types')
  const [filterFloor, setFilterFloor] = useState('All Floors')
  const [searchTerm, setSearchTerm] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({})
  
  const typeConfigs = { 
    'Standard': { size: '25 m²', bed: 'Queen Bed', guests: 2, price: 100, img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=400&auto=format&fit=crop' }, 
    'Deluxe': { size: '35 m²', bed: 'King Bed', guests: 2, price: 150, img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=400&auto=format&fit=crop' }, 
    'Suite': { size: '50 m²', bed: 'King Bed', guests: 3, price: 250, img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=400&auto=format&fit=crop' }, 
    'Family': { size: '45 m²', bed: '2 Queen Beds', guests: 4, price: 200, img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=400&auto=format&fit=crop' } 
  }

// THAY THẾ BIẾN ENRICHEDROOMS CŨ BẰNG ĐOẠN NÀY
  const enrichedRooms = rooms.map(room => {
    const cleanNum = room.RoomNumber.replace('room', ''), num = parseInt(cleanNum)
    const type = num % 4 === 1 ? 'Deluxe' : num % 4 === 2 ? 'Suite' : num % 4 === 3 ? 'Family' : 'Standard'
    const dbConf = customConfigs[cleanNum] || {}
    
    // ĐỒNG BỘ THẬT: Ép trạng thái phòng dựa theo database đặt phòng thực tế
    const isActualOccupied = dbConf.reservationStatus === 'Reserved'
    
    const currentConfig = { 
      ...typeConfigs[type], 
      reservationStatus: isActualOccupied ? 'Reserved' : 'Not Reserved', 
      roomStatus: isActualOccupied ? 'Occupied' : 'Clean', 
      returnStatus: 'Ready', foStatus: isActualOccupied ? 'Occupied' : 'Vacant', 
      roomClass: 'Main', roomCapacity: typeConfigs[type].guests + ' Guests', 
      bedType: typeConfigs[type].bed, amenities: ALL_AMENITIES.slice(0, 6), 
      ...dbConf 
    }
    
    // Đè biến Motion của MQTT giả lập bằng logic đặt phòng thật
    return { ...room, Motion: isActualOccupied ? 1 : 0, cleanNum, floor: cleanNum.length === 3 ? cleanNum.substring(0, 1) : cleanNum.substring(0, 2), type, config: currentConfig }
  })

  const filteredRooms = enrichedRooms.filter(room => (filterType === 'All Types' || room.type === filterType) && (filterFloor === 'All Floors' || room.floor === filterFloor) && (room.cleanNum.includes(searchTerm))).sort((a, b) => parseInt(a.cleanNum) - parseInt(b.cleanNum))
  useEffect(() => { if (!selectedRoomNum && filteredRooms.length > 0) setSelectedRoomNum(filteredRooms[0].cleanNum) }, [filteredRooms, selectedRoomNum])
  const activeRoom = enrichedRooms.find(r => r.cleanNum === selectedRoomNum)

  const openEditModal = () => { 
    setEditForm({ price: activeRoom.config.price, reservationStatus: activeRoom.config.reservationStatus, roomStatus: activeRoom.config.roomStatus, returnStatus: activeRoom.config.returnStatus, foStatus: activeRoom.config.foStatus, roomClass: activeRoom.config.roomClass, roomCapacity: activeRoom.config.roomCapacity, bedType: activeRoom.config.bedType, amenities: activeRoom.config.amenities || [], img: activeRoom.config.img })
    setIsEditing(true) 
  }

  const handleSaveChanges = async () => {
    try {
      const payload = { room_number: activeRoom.cleanNum, price: parseInt(editForm.price), reservation_status: editForm.reservationStatus, room_status: editForm.roomStatus, return_status: editForm.returnStatus, fo_status: editForm.foStatus, room_class: editForm.roomClass, room_capacity: editForm.roomCapacity, bed_type: editForm.bedType, amenities: editForm.amenities, main_image: editForm.img }
      await axios.post('http://127.0.0.1:5000/api/rooms/update_config', payload)
      updateCustomConfig(activeRoom.cleanNum, payload) 
      setIsEditing(false)
    } catch (error) { alert("Lỗi kết nối lưu dữ liệu!") }
  }

  const toggleAmenity = (amenity) => setEditForm(prev => ({ ...prev, amenities: prev.amenities.includes(amenity) ? prev.amenities.filter(a => a !== amenity) : [...prev.amenities, amenity] }))
  
  // Lọc lịch sử đặt phòng của phòng hiện tại
  const roomHistory = activeRoom ? bookings.filter(b => b.room_number === activeRoom.cleanNum) : []

  return (
    <div className="animate-fade-in flex gap-6 h-[85vh] relative">
      
      {/* LEFT COLUMN: ROOM LIST (MỞ RỘNG) */}
      <div className="w-5/12 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-full mr-2"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} /><input type="text" placeholder="Search room..." className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
          <div className="flex gap-2">
            <select className="px-3 py-2 border bg-white rounded-lg text-sm" value={filterFloor} onChange={(e) => setFilterFloor(e.target.value)}><option value="All Floors">All Floors</option>{[...Array(10).keys()].map(i => <option key={i+1} value={(i+1).toString()}>Floor {i+1}</option>)}</select>
            <select className="px-3 py-2 border bg-white rounded-lg text-sm" value={filterType} onChange={(e) => setFilterType(e.target.value)}><option value="All Types">All Types</option><option value="Standard">Standard</option><option value="Deluxe">Deluxe</option><option value="Suite">Suite</option><option value="Family">Family</option></select>
          </div>
        </div>
        
        <div className="overflow-y-auto pr-2 space-y-3 custom-scrollbar pb-10">
          {filteredRooms.length === 0 ? <div className="text-center py-10 text-gray-400">Không tìm thấy phòng.</div> : filteredRooms.map((room) => {
            const isActive = selectedRoomNum === room.cleanNum
            return (
              <div key={room.cleanNum} onClick={() => setSelectedRoomNum(room.cleanNum)} className={`bg-white p-3 rounded-2xl border transition-all flex gap-4 cursor-pointer items-center ${isActive ? 'border-gray-800 ring-2 ring-gray-800/10' : 'border-gray-100 hover:shadow-sm'}`}>
                <img src={room.config.img} className="w-24 h-16 object-cover rounded-xl" alt="room" />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-bold text-gray-800">{room.type} #{room.cleanNum}</h3>
                      <div className="flex gap-3 text-xs text-gray-500 mt-1"><span className="flex items-center gap-1"><MapPin size={12}/> Fl {room.floor}</span><span className="flex items-center gap-1"><Bed size={12}/> {room.config.bedType}</span></div>
                    </div>
                    
                    {/* KHU VỰC BADGE ĐÃ ĐƯỢC LÀM MỚI THEO YÊU CẦU */}
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider ${room.Motion ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>{room.Motion ? 'Occupied' : 'Available'}</span>
                      <div className="p-1.5 bg-gray-50 text-gray-400 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition"><Eye size={16}/></div>
                    </div>

                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: ROOM DETAILS (DESIGN MỚI MÔ PHỎNG HÌNH 2) */}
      <div className="w-7/12">
        {activeRoom && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-y-auto h-full custom-scrollbar">
            
            {/* Header Details */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{activeRoom.type} Room #{activeRoom.cleanNum}</h2>
              <button onClick={openEditModal} className="bg-gray-50 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold text-gray-700 transition flex items-center gap-2"><Edit size={16}/> Edit Details</button>
            </div>

            {/* Split Top Section (Images & Info) */}
            <div className="flex gap-8 mb-8 border-b border-gray-100 pb-8">
              {/* Left Images */}
              <div className="w-1/2 flex flex-col gap-2">
                <img src={activeRoom.config.img} className="w-full h-44 object-cover rounded-xl border border-gray-100" alt="Main" />
                <div className="grid grid-cols-4 gap-2 mt-1">
                  <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=300&auto=format&fit=crop" className="w-full h-12 object-cover rounded-md border border-gray-100" alt="thumb1" />
                  <img src="https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=300&auto=format&fit=crop" className="w-full h-12 object-cover rounded-md border border-gray-100" alt="thumb2" />
                  <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=300&auto=format&fit=crop" className="w-full h-12 object-cover rounded-md border border-gray-100" alt="thumb3" />
                  <div className="w-full h-12 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100 cursor-pointer"><Plus size={16}/></div>
                </div>
                <button className="w-full py-2.5 mt-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition">Upload New Photo</button>
              </div>

              {/* Right Info Grid */}
              <div className="w-1/2">
                <div className="mb-6 flex justify-between items-start">
                  <h2 className="text-4xl font-black text-gray-800">${activeRoom.config.price}<span className="text-base font-medium text-gray-500">/night</span></h2>
                </div>
                
                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mb-8">
                  <div><span className="text-gray-400 text-xs font-bold block mb-1">Room Status</span><span className="font-bold text-indigo-600 flex items-center gap-1"><Sparkles size={14}/> {activeRoom.config.roomStatus}</span></div>
                  <div><span className="text-gray-400 text-xs font-bold block mb-1">Return Status</span><span className="font-bold text-gray-800">{activeRoom.config.returnStatus}</span></div>
                  <div><span className="text-gray-400 text-xs font-bold block mb-1">Room Class</span><span className="font-bold text-gray-800">{activeRoom.config.roomClass}</span></div>
                  <div><span className="text-gray-400 text-xs font-bold block mb-1">Capacity</span><span className="font-bold text-gray-800">{activeRoom.config.roomCapacity}</span></div>
                  <div><span className="text-gray-400 text-xs font-bold block mb-1">FO Status</span><span className="font-bold text-gray-800">{activeRoom.config.foStatus}</span></div>
                </div>

                <h4 className="font-bold text-gray-800 mb-3 text-sm">Room Amenities</h4>
                <div className="grid grid-cols-2 gap-3 text-xs font-medium text-gray-600">
                  {activeRoom.config.amenities?.map(am => (
                    <div key={am} className="flex items-center gap-2"><span className="text-gray-400">{getAmenityIcon(am)}</span> {am}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Smart IoT Hub */}
            <div className="bg-gray-50 border border-gray-200 p-5 rounded-2xl mb-8 relative">
              <div className="flex justify-between items-center mb-4"><div className="flex items-center gap-2 font-bold text-lg text-gray-800"><Cpu className="text-indigo-500" size={20}/> Smart IoT Hub</div><span className="flex items-center gap-1 text-[10px] uppercase font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> Live</span></div>
              <div className="flex justify-between items-center bg-white border border-gray-100 p-3 rounded-xl mb-4 text-sm shadow-sm">
                <div className="flex items-center gap-2 font-medium text-gray-700"><Thermometer size={16} className="text-orange-500"/> {activeRoom.Temperature.toFixed(1)}°C</div><div className="flex items-center gap-2 border-l border-gray-200 pl-4 font-medium text-gray-700"><Droplets size={16} className="text-blue-500"/> {activeRoom.Humidity.toFixed(1)}%</div><div className="flex items-center gap-2 border-l border-gray-200 pl-4">{activeRoom.Smoke > 100 ? <span className="text-red-500 font-bold flex"><ShieldAlert size={14}/> Danger</span> : <span className="text-green-600 font-medium flex"><ShieldAlert size={14}/> Safe</span>}</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button onClick={() => sendCommand(activeRoom.floor, activeRoom.cleanNum, 'light', 'ON')} className="bg-white hover:border-[#eaff96] border border-gray-200 p-3 rounded-xl flex flex-col items-center gap-2 shadow-sm transition"><Power size={20} className="text-gray-400"/> <span className="text-[10px] font-bold">LIGHT</span></button>
                <button onClick={() => sendCommand(activeRoom.floor, activeRoom.cleanNum, 'ac', 'ON')} className="bg-white hover:border-[#eaff96] border border-gray-200 p-3 rounded-xl flex flex-col items-center gap-2 shadow-sm transition"><Wind size={20} className="text-gray-400"/> <span className="text-[10px] font-bold">AC</span></button>
                <button onClick={() => sendCommand(activeRoom.floor, activeRoom.cleanNum, 'door', 'UNLOCK')} className="bg-white hover:border-[#eaff96] border border-gray-200 p-3 rounded-xl flex flex-col items-center gap-2 shadow-sm transition"><Unlock size={20} className="text-gray-400"/> <span className="text-[10px] font-bold">DOOR</span></button>
              </div>
            </div>

            {/* Room Booking History */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4">Room Booking History</h3>
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-400 border-b border-gray-100">
                  <tr><th className="pb-3 font-bold">Order ID</th><th className="pb-3 font-bold">Check In</th><th className="pb-3 font-bold">Check Out</th><th className="pb-3 font-bold">Guest</th><th className="pb-3 font-bold">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {roomHistory.length === 0 ? <tr><td colSpan="5" className="py-6 text-center text-gray-400 italic">No booking history for this room yet.</td></tr> : 
                    roomHistory.map((h, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition">
                      <td className="py-4 text-gray-500">#{h.order_id}</td>
                      <td className="py-4 font-medium text-gray-800">{h.check_in}</td>
                      <td className="py-4 font-medium text-gray-800">{h.check_out}</td>
                      <td className="py-4 font-bold text-gray-800">{h.guest_name}</td>
                      <td className="py-4"><span className={`px-2 py-1 rounded text-[10px] font-bold ${getStatusStyle(h.status)}`}>{h.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}
      </div>

      {/* GIAO DIỆN EDIT MODAL */}
      {isEditing && activeRoom && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-[#f8f9fa] w-full max-w-5xl h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-8 py-5 flex justify-between items-center bg-[#f8f9fa] sticky top-0 z-10 border-b border-gray-200">
              <div className="flex items-center gap-4"><button onClick={() => setIsEditing(false)} className="p-2 hover:bg-gray-200 rounded-full transition"><ArrowLeft size={20} className="text-gray-500"/></button><div><p className="text-xs text-gray-500 font-medium">Room Edit</p><h2 className="text-2xl font-bold text-gray-800">{activeRoom.type} No.{activeRoom.cleanNum}</h2></div></div>
              <div className="flex gap-3"><button onClick={() => setIsEditing(false)} className="px-6 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm">Close</button><button onClick={handleSaveChanges} className="bg-green-600 px-6 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-green-700 flex items-center gap-2 transition shadow-sm"><Save size={16}/> Save Change</button></div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="mb-10">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Room Picture</h3>
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    <div className="relative shrink-0 w-40 h-28"><img src={editForm.img} className="w-full h-full object-cover rounded-xl border border-gray-200" alt="Main"/><div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur text-[9px] font-black px-3 py-1 rounded text-gray-800 shadow uppercase tracking-wider border border-gray-100">MAIN IMAGE</div></div>
                    <button className="w-40 h-28 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition shrink-0 bg-white"><Plus size={20} className="mb-2 text-gray-400"/><span className="text-sm font-medium">Add image</span></button>
                  </div>
                </div>

                <div className="mb-10">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Room Details</h3>
                  <div className="grid grid-cols-4 gap-6">
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Price</label><div className="relative"><input type="number" value={editForm.price} onChange={e=>setEditForm({...editForm, price: e.target.value})} className="w-full pl-4 pr-12 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#eaff96] outline-none text-gray-800 font-medium" /><span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">/night</span></div></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Reservation Status</label><select value={editForm.reservationStatus} onChange={e=>setEditForm({...editForm, reservationStatus: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Not Reserved</option><option>Reserved</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Type</label><select disabled className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 font-bold outline-none cursor-not-allowed"><option>{activeRoom.type}</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Number</label><input type="text" value={activeRoom.cleanNum} disabled className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 font-bold outline-none cursor-not-allowed" /></div>
                    
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Status</label><select value={editForm.roomStatus} onChange={e=>setEditForm({...editForm, roomStatus: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Clean</option><option>Dirty</option><option>Inspected</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Return Status</label><select value={editForm.returnStatus} onChange={e=>setEditForm({...editForm, returnStatus: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Ready</option><option>Maintenance</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">FO Status</label><select value={editForm.foStatus} onChange={e=>setEditForm({...editForm, foStatus: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Vacant</option><option>Occupied</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Class</label><select value={editForm.roomClass} onChange={e=>setEditForm({...editForm, roomClass: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Main</option><option>Superior</option></select></div>
                    
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Room Capacity</label><select value={editForm.roomCapacity} onChange={e=>setEditForm({...editForm, roomCapacity: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>1-2 Guests</option><option>2-4 Guests</option><option>4+ Guests</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-700 mb-2">Bed Type</label><select value={editForm.bedType} onChange={e=>setEditForm({...editForm, bedType: e.target.value})} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 font-medium outline-none"><option>Queen Bed</option><option>King Bed</option><option>2 Queen Beds</option><option>King Size</option></select></div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Room Amenities</h3>
                  <div className="grid grid-cols-5 gap-y-4 gap-x-6">
                    {ALL_AMENITIES.map((amenity) => {
                      const isChecked = editForm.amenities.includes(amenity); 
                      return (
                        <label key={amenity} className="flex items-center gap-3 cursor-pointer group" onClick={(e) => { e.preventDefault(); toggleAmenity(amenity); }}>
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isChecked ? 'bg-green-500 border-green-500' : 'bg-gray-50 border-gray-300 group-hover:border-gray-400'}`}>
                            {isChecked && <Check size={14} className="text-white stroke-[3]" />}
                          </div>
                          <span className={`text-sm font-medium ${isChecked ? 'text-gray-900' : 'text-gray-400'}`}>{amenity}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ==========================================
// 3.1 GIAO DIỆN DANH SÁCH BOOKING (ĐÃ ĐỒNG BỘ STYLE VỚI TIMELINE)
// ==========================================
const ReservationListView = ({ bookings, onNew, onSelect, currentView, onViewChange }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [bookingSearch, setBookingSearch] = useState('')

  const sortedBookings = [...bookings].sort((a, b) => {
    if (!sortConfig.key) return 0
    let aVal = a[sortConfig.key], bVal = b[sortConfig.key]
    if (sortConfig.key === 'order_id' || sortConfig.key === 'room_number') { aVal = parseInt(aVal); bVal = parseInt(bVal) }
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
    return 0
  })

  const filteredBookings = sortedBookings.filter(b => 
    b.guest_name.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.room_number.includes(bookingSearch) ||
    b.order_id.includes(bookingSearch)
  )

  const requestSort = (key) => setSortConfig({ key, direction: (sortConfig.key === key && sortConfig.direction === 'asc') ? 'desc' : 'asc' })
  const renderSortIcon = (key) => sortConfig.key !== key ? <ChevronDown size={14} className="text-gray-300 opacity-0 group-hover:opacity-100" /> : (sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-gray-800" /> : <ChevronDown size={14} className="text-gray-800" />)

  const handleExportExcel = () => {
    const headers = ["Book ID", "Guest Name", "Room Type", "Room No", "Check In", "Check Out", "Status", "Total Paid"]
    const rows = filteredBookings.map(b => [`#${b.order_id}`, b.guest_name, b.room_type, b.room_number, b.check_in, b.check_out, b.status, `$${b.total}`])
    let csvContent = "\uFEFF" 
    csvContent += headers.join(",") + "\n"
    rows.forEach(row => { csvContent += row.map(val => `"${val.toString().replace(/"/g, '""')}"`).join(",") + "\n" })
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `Dai_Hotel_Bookings_${new Date().toISOString().slice(0,10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleExportPDF = () => {
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>Booking Report - Dai Hotel</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #333; }
            .header { text-align: center; border-bottom: 2px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { margin: 0; font-size: 26px; color: #111827; letter-spacing: 0.5px; }
            .header p { margin: 6px 0 0 0; color: #6b7280; font-size: 13px; font-weight: 500; }
            .meta-info { margin-bottom: 25px; font-size: 13px; color: #4b5563; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #e5e7eb; padding: 12px 14px; text-align: left; font-size: 13px; }
            th { background-color: #f9fafb; color: #374151; font-weight: 700; }
            tr:nth-child(even) { background-color: #fbfbfb; }
            .status-badge { font-weight: bold; font-size: 11px; padding: 4px 8px; border-radius: 6px; text-transform: uppercase; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>DAI HOTEL MANAGEMENT SYSTEM</h1>
            <p>BÁO CÁO HỆ THỐNG DANH SÁCH ĐẶT PHÒNG PHÒNG (BOOKING REPORT)</p>
          </div>
          <div class="meta-info">
            <p><strong>Cán bộ xuất file:</strong> Trần Huỳnh Trọng Đài (Admin)</p>
            <p><strong>Thời gian kết xuất dữ liệu:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Tổng số bản ghi thỏa mãn:</strong> ${filteredBookings.length} lượt đặt phòng</p>
          </div>
          <table>
            <thead><tr><th>Book ID</th><th>Guest Name</th><th>Room Type</th><th>Room No</th><th>Check In</th><th>Check Out</th><th>Status</th><th>Total Paid</th></tr></thead>
            <tbody>
              ${filteredBookings.map(b => `<tr><td>#${b.order_id}</td><td><strong>${b.guest_name}</strong></td><td>${b.room_type}</td><td><span style="color: #4f46e5; font-weight: bold;">Room ${b.room_number}</span></td><td>${b.check_in}</td><td>${b.check_out}</td><td><span class="status-badge">${b.status}</span></td><td><strong>$${b.total.toFixed(2)}</strong></td></tr>`).join('')}
            </tbody>
          </table>
          <script>window.onload = function() { window.print(); setTimeout(function() { window.close(); }, 500); }</script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div className="animate-fade-in bg-white rounded-2xl border border-gray-200 h-[85vh] flex flex-col overflow-hidden shadow-sm">
      
      {/* HEADER: Y CHANG TIMELINE */}
      <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white z-20">
        <div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Guest Database</p>
          <h2 className="text-3xl font-black text-gray-800">Booking Management</h2>
        </div>
        
        <div className="flex gap-4 items-center">
          {/* Ô Tìm Kiếm - Thiết kế lại bo tròn */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" placeholder="Search booking ID, name..." 
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none w-56 focus:bg-white focus:ring-2 focus:ring-[#eaff96] transition font-medium"
              value={bookingSearch} onChange={e => setBookingSearch(e.target.value)}
            />
          </div>

          <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition shadow-sm"><FileText size={16}/> PDF</button>
          <button onClick={handleExportExcel} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition shadow-sm"><Download size={16}/> Excel</button>
          
          {/* NÚT CHUYỂN ĐỔI */}
          <div className="flex p-1 bg-gray-100/80 rounded-xl border border-gray-200 shadow-inner">
            <button onClick={() => onViewChange('timeline')} className={`px-5 py-2 rounded-lg text-sm font-black transition ${currentView === 'timeline' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-800'}`}>Timeline</button>
            <button onClick={() => onViewChange('list')} className={`px-5 py-2 rounded-lg text-sm font-black transition ${currentView === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-800'}`}>List View</button>
          </div>

          {/* NÚT TẠO BOOKING - THEO CHUẨN MÀU ĐEN + XANH DẠI */}
          <button onClick={onNew} className="bg-gray-900 px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 text-[#eaff96] hover:bg-gray-800 transition shadow-md">
            <Plus size={18}/> Create new booking
          </button>
        </div>
      </div>
      
      {/* NỘI DUNG BẢNG */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/30">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 bg-white sticky top-0 border-b border-gray-200 z-10 shadow-sm uppercase tracking-wider font-black">
            <tr>
              <th className="px-8 py-5 cursor-pointer group" onClick={() => requestSort('order_id')}><div className="flex items-center gap-1">ID {renderSortIcon('order_id')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('guest_name')}><div className="flex items-center gap-1">Name {renderSortIcon('guest_name')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('room_type')}><div className="flex items-center gap-1">Room {renderSortIcon('room_type')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('room_number')}><div className="flex items-center gap-1">No. {renderSortIcon('room_number')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('check_in')}><div className="flex items-center gap-1"><CalendarIcon size={14}/> Check In {renderSortIcon('check_in')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('check_out')}><div className="flex items-center gap-1"><CalendarIcon size={14}/> Check Out {renderSortIcon('check_out')}</div></th>
              <th className="px-6 py-5 cursor-pointer group" onClick={() => requestSort('status')}><div className="flex items-center gap-1">Status {renderSortIcon('status')}</div></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {filteredBookings.length === 0 ? <tr><td colSpan="7" className="text-center py-10 text-gray-400 italic font-bold">Không tìm thấy dữ liệu đặt phòng phù hợp với từ khóa.</td></tr> : 
            filteredBookings.map((res) => {
              const currentStatus = getDynamicStatus(res);
              return (
                <tr key={res.order_id} onClick={() => onSelect(res)} className="hover:bg-gray-50/80 cursor-pointer transition">
                  <td className="px-8 py-4 font-bold text-gray-400">#{res.order_id}</td>
                  <td className="px-6 py-4 font-black text-gray-800 text-base">{res.guest_name}</td>
                  <td className="px-6 py-4 font-bold text-gray-500">{res.room_type}</td>
                  <td className="px-6 py-4 font-black text-gray-900">#{res.room_number}</td>
                  <td className="px-6 py-4 font-bold text-gray-500">{res.check_in}</td>
                  <td className="px-6 py-4 font-bold text-gray-500">{res.check_out}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide ${getStatusStyle(currentStatus)}`}>
                      {currentStatus}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// BẢN IN HÓA ĐƠN CHUYÊN NGHIỆP TẠI QUẦY (POS RECEIPT)
 // ==========================================
// CÁC MÀN HÌNH PHỤ TRỢ ĐẶT PHÒNG (STYLE DAI HOTEL)
// ==========================================
const BillReceiptModal = ({ data, type, onClose }) => {
  const isBooking = type === 'booking'
  
  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    const content = isBooking ? `
      <div class="row bold mt-2"><span>Room Charge:</span><span>$${data.roomTotal.toFixed(2)}</span></div>
      <div class="row bold"><span>Buffet Breakfast:</span><span>$${data.buffetTotal.toFixed(2)}</span></div>
      <div class="row"><span>Taxes & Fees:</span><span>$${data.taxAmount.toFixed(2)}</span></div>
      <div class="row" style="color:red;"><span>Coupon Discount:</span><span>-$${data.discountTotal.toFixed(2)}</span></div>
    ` : data.services.map(s => `<div class="row"><span>${s.name}</span><span>$${s.price.toFixed(2)}</span></div>`).join('')

    printWindow.document.write(`
      <html><head><title>Receipt</title>
      <style>
        body { font-family: 'Courier New', Courier, monospace; width: 320px; margin: 0 auto; color: #000; padding: 20px; }
        h2 { text-align: center; font-size: 20px; margin-bottom: 5px; font-weight: 900; }
        .text-center { text-align: center; font-size: 12px; }
        .divider { border-bottom: 2px dashed #000; margin: 15px 0; }
        .row { display: flex; justify-content: space-between; margin: 6px 0; font-size: 14px; }
        .bold { font-weight: bold; }
        .total { font-size: 18px; font-weight: 900; margin-top: 15px; border-top: 2px solid #000; padding-top: 15px; }
      </style>
      </head><body>
        <h2>DAI HOTEL</h2>
        <p class="text-center">123 Nguyen Van Linh, HCMC<br/>Phone: 0123.456.789</p>
        <div class="divider"></div>
        <h3 class="text-center">${isBooking ? 'PREPAID BOOKING RECEIPT' : 'SERVICES CHECKOUT RECEIPT'}</h3>
        <p class="text-center" style="margin-bottom:20px;">Date: ${new Date().toLocaleString()}</p>
        
        <div class="row"><span>Order ID:</span><span class="bold">#${isBooking ? data.orderId : data.order_id}</span></div>
        <div class="row"><span>Guest Name:</span><span class="bold">${isBooking ? data.guestName : data.guest_name}</span></div>
        ${isBooking ? `<div class="row"><span>ID/Passport:</span><span class="bold">${data.idPassport}</span></div>` : ''}
        <div class="row"><span>Room:</span><span class="bold">${isBooking ? data.roomType : data.room_type} #${isBooking ? data.roomNumber : data.room_number}</span></div>
        
        <div class="divider"></div>
        ${content}
        <div class="row total"><span>TOTAL PAID:</span><span>$${isBooking ? data.total.toFixed(2) : data.services_total.toFixed(2)}</span></div>
        
        <div class="divider"></div>
        <p class="text-center">Thank you for choosing Dai Hotel!<br/>Have a wonderful day!</p>
        <script>window.onload=function(){window.print();setTimeout(function(){window.close();},500);}</script>
      </body></html>
    `)
    printWindow.document.close()
  }

  return (
    <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white w-[400px] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100">
        <div className="bg-gray-900 p-8 text-center text-white">
          <h2 className="text-3xl font-black tracking-widest text-[#eaff96]">DAI HOTEL</h2>
          <p className="text-gray-300 text-xs font-bold mt-2 tracking-widest uppercase">{isBooking ? 'Prepaid Receipt' : 'Services Receipt'}</p>
        </div>
        <div className="p-8">
          <div className="flex justify-center mb-6"><div className="w-20 h-20 bg-[#eaff96]/20 text-gray-900 rounded-full flex items-center justify-center"><Check size={40} className="stroke-[3]"/></div></div>
          <p className="text-center font-black text-2xl mb-8 text-gray-800">{isBooking ? 'Booking Confirmed!' : 'Checkout Completed!'}</p>
          <div className="flex justify-between items-center text-xl font-black text-gray-800 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span>TOTAL PAID:</span><span className="text-gray-900">${isBooking ? data.total.toFixed(2) : (data.services_total || 0).toFixed(2)}</span>
          </div>
        </div>
        <div className="flex p-5 gap-4 bg-white border-t border-gray-100">
          <button onClick={onClose} className="flex-1 py-3.5 border border-gray-200 bg-white rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition">Close</button>
          <button onClick={handlePrint} className="flex-1 py-3.5 bg-gray-900 text-[#eaff96] rounded-xl font-black hover:bg-gray-800 flex items-center justify-center gap-2 transition shadow-md"><Printer size={18}/> Print Bill</button>
        </div>
      </div>
    </div>
  )
}

const GuestDetailView = ({ reservation, onBack, onCheckout }) => {
  return (
    <div className="animate-fade-in bg-white border border-gray-200 rounded-2xl h-[85vh] flex flex-col overflow-hidden p-8 shadow-sm">
      <div className="flex mb-8 justify-between items-center border-b border-gray-100 pb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2.5 hover:bg-gray-100 bg-gray-50 border border-gray-200 rounded-xl transition"><ArrowLeft size={20} className="text-gray-600"/></button>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Guest Profile</p>
            <h2 className="text-3xl font-black text-gray-800">{reservation.guest_name}</h2>
          </div>
        </div>
        <span className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wide ${getStatusStyle(reservation.status)}`}>{reservation.status}</span>
      </div>
      <div className="flex-1 flex gap-8 pb-4">
        <div className="w-2/3 bg-gray-50/50 p-8 rounded-3xl border border-gray-100 space-y-6 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div>
              <p className="text-sm font-bold text-gray-400 mb-1">Room Information</p>
              <h3 className="text-2xl font-black text-gray-800">{reservation.room_type} <span className="text-gray-400">#{reservation.room_number}</span></h3>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2"><CalendarIcon size={16} className="text-gray-400"/> In: {reservation.check_in}</p>
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2 mt-2"><CalendarIcon size={16} className="text-gray-400"/> Out: {reservation.check_out}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-black text-lg text-gray-800 mb-4">Service Logs</h4>
            <div className="space-y-3">
              {reservation.services?.length === 0 ? <p className="text-gray-400 text-sm italic font-medium">No services used yet.</p> : 
                reservation.services?.map((s, i) => <div key={i} className="flex justify-between items-center text-sm py-3 border-b border-gray-50 last:border-0"><span className="font-bold text-gray-600">{s.name}</span><span className="font-black text-gray-900">${s.price.toFixed(2)}</span></div>)
              }
            </div>
          </div>
        </div>
        <div className="w-1/3 bg-white p-8 rounded-3xl border border-gray-200 shadow-lg flex flex-col justify-between h-fit relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-900"></div>
          <div>
            <h3 className="text-xl font-black text-gray-800 mb-6">Checkout Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-gray-500"><span>Prepaid upfront</span><span>${reservation.total.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-bold text-gray-500"><span>Services fee</span><span>${reservation.services_total.toFixed(2)}</span></div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex justify-between font-black text-2xl mb-8 text-gray-900"><span>Collect Extra</span><span>${reservation.services_total.toFixed(2)}</span></div>
            {reservation.status === 'In house' ? 
              <button onClick={() => onCheckout(reservation)} className="w-full bg-gray-900 text-[#eaff96] py-4 rounded-xl font-black text-lg hover:bg-gray-800 transition shadow-md flex items-center justify-center gap-2"><CreditCard size={20}/> Checkout & Bill</button>
              : <button disabled className="w-full bg-gray-100 text-gray-400 py-4 rounded-xl font-black text-lg cursor-not-allowed flex items-center justify-center gap-2"><Check size={20}/> Already Checked Out</button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

const AddBookingView = ({ onBack, onSubmit, availableRooms }) => {
  const [form, setForm] = useState({ guestName: '', idPassport: '', email: '', phone: '', checkIn: '2026-05-31', checkOut: '2026-06-02', roomType: 'Deluxe', roomNumber: '', guests: '2 Adults', hasBuffet: false })
  const [couponInput, setCouponInput] = useState('')
  const [isCouponApplied, setIsCouponApplied] = useState(false)

  const filteredRooms = availableRooms.filter(r => r.type === form.roomType)
  useEffect(() => {
    if (filteredRooms.length > 0) { if (!filteredRooms.find(r => r.cleanNum === form.roomNumber)) setForm(prev => ({ ...prev, roomNumber: filteredRooms[0].cleanNum })) }
    else setForm(prev => ({ ...prev, roomNumber: '' }))
  }, [form.roomType, availableRooms])
  
  const selectedRoomConfig = availableRooms.find(r => r.cleanNum === form.roomNumber)
  const baseRoomPrice = selectedRoomConfig ? selectedRoomConfig.price : 0
  const calcNights = Math.max(1, Math.ceil((new Date(form.checkOut) - new Date(form.checkIn)) / (1000*60*60*24)))
  
  const roomTotal = baseRoomPrice * calcNights
  const buffetTotal = form.hasBuffet ? (35 * calcNights) : 0
  const discountTotal = isCouponApplied ? (roomTotal * 0.10) : 0 // Trừ 10% phòng
  const subTotal = roomTotal + buffetTotal
  const taxAmount = 30
  const finalTotal = subTotal - discountTotal + taxAmount

  const applyCoupon = () => { if (couponInput.trim() !== '') setIsCouponApplied(true) }

  return (
    <div className="animate-fade-in bg-white border border-gray-200 rounded-2xl h-[85vh] flex flex-col overflow-hidden p-8 shadow-sm">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
        <div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Reservation</p>
          <h2 className="text-3xl font-black text-gray-800">New Booking</h2>
        </div>
        <button onClick={onBack} className="px-5 py-2.5 bg-gray-50 border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-100 transition flex items-center gap-2"><X size={18}/> Cancel</button>
      </div>
      
      <div className="flex-1 flex gap-8 pb-4">
        <div className="w-2/3 bg-gray-50/50 p-8 rounded-3xl border border-gray-100 space-y-8 overflow-y-auto custom-scrollbar">
          
          <div className="grid grid-cols-2 gap-6">
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">Check In</label><input type="date" value={form.checkIn} onChange={e=>setForm({...form, checkIn: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#eaff96] transition"/></div>
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">Check Out</label><input type="date" value={form.checkOut} onChange={e=>setForm({...form, checkOut: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#eaff96] transition"/></div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">Room Type</label><select value={form.roomType} onChange={e=>setForm({...form, roomType: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#eaff96] transition"><option>Standard</option><option>Deluxe</option><option>Suite</option><option>Family</option></select></div>
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">Select Room</label><select value={form.roomNumber} onChange={e=>setForm({...form, roomNumber: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-black text-gray-900 outline-none focus:ring-2 focus:ring-[#eaff96] transition">{filteredRooms.length === 0 ? <option value="">Hết phòng trống!</option> : filteredRooms.map(r => <option key={r.cleanNum} value={r.cleanNum}>Room #{r.cleanNum} (${r.price}/night)</option>)}</select></div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">Guest Full Name</label><input type="text" placeholder="John Doe" value={form.guestName} onChange={e=>setForm({...form, guestName: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#eaff96] transition"/></div>
            <div><label className="text-xs font-black text-gray-500 uppercase tracking-wide block mb-2">ID / Passport No.</label><input type="text" placeholder="ID Number..." value={form.idPassport} onChange={e=>setForm({...form, idPassport: e.target.value})} className="bg-white border border-gray-200 p-3.5 rounded-xl w-full font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#eaff96] transition"/></div>
          </div>
          
          <label className="flex items-center gap-4 cursor-pointer mt-4 bg-white p-4 rounded-xl border border-gray-200 hover:border-gray-400 hover:shadow-sm transition" onClick={(e) => { e.preventDefault(); setForm({...form, hasBuffet: !form.hasBuffet}) }}>
            <div className={`w-6 h-6 border-2 rounded-lg flex items-center justify-center transition-colors ${form.hasBuffet ? 'bg-gray-900 border-gray-900' : 'bg-gray-50 border-gray-300'}`}>{form.hasBuffet && <Check size={16} className="text-[#eaff96] stroke-[3]"/>}</div>
            <div>
              <span className="font-black text-base text-gray-800 block">Include Buffet Breakfast</span>
              <span className="font-bold text-xs text-gray-400">$35 / night per person</span>
            </div>
          </label>
        </div>
        
        <div className="w-1/3 bg-gray-900 p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
          {/* Vùng phát sáng nền ở góc phải trên (chỉ thuần thẩm mỹ đồ họa) */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#eaff96] opacity-10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
          <div className="relative z-10">
            <h3 className="font-black text-2xl mb-8 text-white">Payment Summary</h3>
            <div className="space-y-5">
              <div className="flex justify-between text-sm font-bold text-gray-400"><span>Room charge ({calcNights} nights)</span><span className="text-white">${roomTotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-bold text-gray-400"><span>Buffet breakfast</span><span className="text-white">${buffetTotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-bold text-gray-400"><span>Taxes & Fees</span><span className="text-white">${taxAmount.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-black text-[#eaff96]"><span>Discount (10% Coupon)</span><span>-${discountTotal.toFixed(2)}</span></div>
            </div>
            
            <div className="flex gap-2 mt-8">
              <input type="text" placeholder="Promo code..." value={couponInput} onChange={e=>setCouponInput(e.target.value)} disabled={isCouponApplied} className="bg-gray-800 border border-gray-700 p-3 rounded-xl flex-1 text-sm text-white outline-none focus:border-[#eaff96] disabled:opacity-50 font-bold"/>
              <button onClick={applyCoupon} disabled={isCouponApplied} className="bg-gray-700 px-5 py-3 rounded-xl font-black text-sm text-white hover:bg-gray-600 transition disabled:opacity-50">Apply</button>
            </div>
          </div>
          
          <div className="relative z-10 border-t border-gray-800 pt-6 mt-8">
            <div className="flex justify-between items-end mb-6">
              <span className="text-gray-400 font-bold">Total Prepaid</span>
              <span className="text-[#eaff96] text-4xl font-black">${finalTotal.toFixed(2)}</span>
            </div>
            <button onClick={() => { if(!form.guestName || !form.idPassport) return alert("Vui lòng điền đủ Tên và ID/Passport!"); onSubmit({...form, roomTotal, buffetTotal, discountTotal, taxAmount, total: finalTotal}) }} className={`w-full py-4.5 bg-[#eaff96] text-gray-900 rounded-xl font-black text-lg shadow-lg hover:brightness-95 transition flex items-center justify-center gap-2`}>
              <Check size={20} className="stroke-[3]"/> Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
// ==========================================
// 3.2 GIAO DIỆN SƠ ĐỒ THỜI GIAN (TIMELINE/GANTT CHART)
// ==========================================
const ReservationTimelineView = ({ bookings, onNew, currentView, onViewChange }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 2);

  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    return d;
  });

  const roomGroups = { 'Suite': [], 'Deluxe': [], 'Standard': [], 'Family': [] };
  bookings.forEach(b => {
    if (!roomGroups[b.room_type]) roomGroups[b.room_type] = [];
    if (!roomGroups[b.room_type].includes(b.room_number)) roomGroups[b.room_type].push(b.room_number);
  });

  const cellWidth = 120; 

  return (
    <div className="animate-fade-in bg-white rounded-2xl border border-gray-200 h-[85vh] flex flex-col overflow-hidden shadow-sm">
      {/* HEADER: Đã đưa nút Toggle vào đây cho an toàn, không bị đè */}
      <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white z-20">
        <div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Booking Timeline</p>
          <h2 className="text-3xl font-black text-gray-800">
            {today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
          </h2>
        </div>
        <div className="flex gap-4 items-center">
          {/* NÚT CHUYỂN ĐỔI CHẾ ĐỘ XEM ĐƯỢC TÍCH HỢP VÀO HEADER */}
          <div className="flex p-1 bg-gray-100/80 rounded-xl border border-gray-200 shadow-inner">
            <button onClick={() => onViewChange('timeline')} className={`px-5 py-2 rounded-lg text-sm font-black transition ${currentView === 'timeline' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-800'}`}>Timeline</button>
            <button onClick={() => onViewChange('list')} className={`px-5 py-2 rounded-lg text-sm font-black transition ${currentView === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-800'}`}>List View</button>
          </div>
          
          <button onClick={onNew} className="bg-gray-900 px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 text-[#eaff96] hover:bg-gray-800 transition shadow-md">
            <Plus size={18}/> Create new booking
          </button>
        </div>
      </div>

      {/* TIMELINE BODY */}
      <div className="flex-1 overflow-auto relative custom-scrollbar bg-gray-50/30">
        <div className="min-w-max">
          
          {/* THANH NGÀY THÁNG */}
          <div className="flex sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
            <div className="w-56 shrink-0 border-r border-gray-200 bg-gray-50/50 p-4 font-black text-gray-800 flex items-end">
              Room Category
            </div>
            <div className="flex">
              {days.map((d, i) => {
                const isToday = d.getTime() === today.getTime();
                return (
                  <div key={i} style={{ width: cellWidth }} className={`shrink-0 flex flex-col items-center justify-center py-3 border-r border-gray-100 ${isToday ? 'bg-[#eaff96]/20' : 'bg-white'}`}>
                    <p className={`text-[10px] font-black uppercase ${isToday ? 'text-gray-900' : 'text-gray-400'}`}>
                      {d.toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <div className={`mt-1 w-9 h-9 flex items-center justify-center rounded-xl text-lg font-black ${isToday ? 'bg-[#eaff96] text-gray-900 shadow-sm border border-[#d4eb71]' : 'text-gray-700'}`}>
                      {d.getDate()}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RENDER CÁC PHÒNG */}
          {Object.entries(roomGroups).map(([type, rooms]) => {
            if (rooms.length === 0) return null;
            return (
              <div key={type}>
                <div className="bg-gray-100/80 px-6 py-2.5 sticky left-0 z-20 border-b border-gray-200">
                  <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">{type} Rooms</h3>
                </div>
                
                {rooms.map(roomNum => {
                  const roomBookings = bookings.filter(b => b.room_number === roomNum);
                  return (
                    <div key={roomNum} className="flex border-b border-gray-100 bg-white hover:bg-gray-50/80 transition relative group h-24">
                      
                      <div className="w-56 shrink-0 border-r border-gray-200 p-4 sticky left-0 z-10 bg-white group-hover:bg-gray-50/80 flex flex-col justify-center">
                        <p className="font-black text-gray-800 text-lg">{type} <span className="text-gray-400 font-medium">#{roomNum}</span></p>
                      </div>
                      
                      <div className="flex relative" style={{ width: days.length * cellWidth }}>
                        {days.map((_, i) => (
                          <div key={i} style={{ width: cellWidth }} className="shrink-0 border-r border-gray-100 relative group/cell">
                            <div className="absolute inset-2 border-2 border-dashed border-gray-200 rounded-xl opacity-0 group-hover/cell:opacity-100 flex items-center justify-center text-gray-400 bg-white cursor-pointer hover:border-[#eaff96] hover:bg-[#eaff96]/10 hover:text-gray-800 transition" onClick={onNew}>
                              <Plus size={20} />
                            </div>
                          </div>
                        ))}
                        
                        {/* KHỐI BOOKING ĐÃ ĐƯỢC CHUẨN HÓA LOGIC MATH.ROUND() */}
                        {roomBookings.map(b => {
                          const bStart = new Date(b.check_in); bStart.setHours(0,0,0,0);
                          const bEnd = new Date(b.check_out); bEnd.setHours(0,0,0,0);
                          
                          // Ép kiểu làm tròn để tránh số lẻ mili-giây gây lệch pixel
                          let startDiff = Math.round((bStart - startDate) / (1000*60*60*24));
                          let length = Math.round((bEnd - bStart) / (1000*60*60*24));
                          
                          if (startDiff < 0) { length += startDiff; startDiff = 0; }
                          if (startDiff + length > days.length) length = days.length - startDiff;
                          if (length <= 0 || startDiff >= days.length) return null;

                          // Theme Style theo chuẩn Dai Hotel (#eaff96)
                          const isUpcoming = b.status === 'Upcoming';
                          const bgColor = isUpcoming ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#eaff96] border-[#d4eb71] shadow-md';
                          const txtColor = isUpcoming ? 'text-gray-600' : 'text-gray-900';
                          const iconColor = isUpcoming ? 'text-gray-400' : 'text-gray-700';

                          return (
                            <div key={b.order_id} 
                                 className={`absolute top-3 bottom-3 rounded-2xl border p-3.5 overflow-hidden cursor-pointer hover:brightness-95 transition z-10 flex flex-col justify-center ${bgColor}`}
                                 style={{ left: `${startDiff * cellWidth + 8}px`, width: `${length * cellWidth - 16}px` }}
                                 title={b.guest_name}>
                              <p className={`text-sm font-black truncate mb-1 ${txtColor}`}>{b.guest_name}</p>
                              <div className={`text-xs font-bold flex items-center gap-3 ${iconColor}`}>
                                <span className="flex items-center gap-1"><User size={12}/> {b.guests.split(' ')[0]}</span>
                                <span className="flex items-center gap-1">🌙 {length}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ==========================================
// 3. MODULE RESERVATION (QUẢN LÝ CHUNG VÀ ĐIỀU HƯỚNG VIEW)
// ==========================================
const ReservationModule = ({ bookings, availableRooms, fetchAllData }) => {
  const [view, setView] = useState('timeline') 
  const [selectedRes, setSelectedRes] = useState(null)
  const [billData, setBillData] = useState(null)
  const [billType, setBillType] = useState(null) 

  const handleAddBooking = async (form) => { 
    try { 
      const res = await axios.post('http://127.0.0.1:5000/api/bookings/add', { guest_name: form.guestName, id_passport: form.idPassport, email: form.email, phone: form.phone, room_type: form.roomType, room_number: form.roomNumber, check_in: form.checkIn, check_out: form.checkOut, guests: form.guests, total: form.total }); 
      await fetchAllData(); 
      setBillData({ ...form, orderId: res.data.order_id }); setBillType('booking')
    } catch (e) { alert("Lỗi hệ thống!") } 
  }

  const handleCheckout = async (reservation) => { 
    try { 
      await axios.post('http://127.0.0.1:5000/api/bookings/checkout', { order_id: reservation.order_id, room_number: reservation.room_number }); 
      await fetchAllData(); 
      setBillData(reservation); setBillType('checkout')
    } catch (e) { alert("Lỗi thanh toán!") } 
  }

  const closeBillModal = () => { setBillData(null); setBillType(null); setView('timeline') }

  return (
    <div className="relative">
      {/* Đã bỏ thanh Menu trôi nổi (absolute) ở đây. 
        Giờ đây nút chuyển đổi View nằm gọt gàng bên trong Header của Timeline và List View. 
      */}
      {view === 'add' && <AddBookingView onBack={() => setView('timeline')} onSubmit={handleAddBooking} availableRooms={availableRooms} />}
      {view === 'detail' && <GuestDetailView reservation={selectedRes} onBack={() => setView('timeline')} onCheckout={handleCheckout} />}
{view === 'list' && <ReservationListView bookings={bookings} onNew={() => setView('add')} onSelect={(res) => { setSelectedRes(res); setView('detail') }} currentView={view} onViewChange={setView} />}
      {view === 'timeline' && <ReservationTimelineView bookings={bookings} onNew={() => setView('add')} currentView={view} onViewChange={setView} />}
      
      {billData && <BillReceiptModal data={billData} type={billType} onClose={closeBillModal} />}
    </div>
  )
}

// ==========================================
// MODULE: LOGIN & REGISTER TÍCH HỢP DB THẬT
// ==========================================
const LoginView = ({ onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState(''); 
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState(''); // Chỉ dùng khi đăng ký
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccessMsg('');

    if (isLoginMode) {
      // XỬ LÝ ĐĂNG NHẬP
      try {
        const res = await axios.post('http://127.0.0.1:5000/api/login', { username, password });
        if (res.data.status === 'success') {
          onLogin(res.data.full_name); 
        } else {
          setError(res.data.message);
        }
      } catch (err) { setError("Không thể kết nối đến máy chủ Backend!"); }
      
    } else {
      // XỬ LÝ ĐĂNG KÝ
      if (!username || !password || !fullName) return setError("Vui lòng điền đủ thông tin!");
      try {
        const res = await axios.post('http://127.0.0.1:5000/api/register', { username, password, full_name: fullName });
        if (res.data.status === 'success') {
          setSuccessMsg("Tạo tài khoản thành công! Vui lòng Đăng nhập.");
          setIsLoginMode(true);
          setPassword('');
        } else {
          setError(res.data.message);
        }
      } catch (err) { setError("Không thể kết nối đến máy chủ Backend!"); }
    }
  };

  return (
    <div className="flex h-screen w-full bg-white animate-fade-in font-sans">
      <div className="hidden lg:flex w-1/2 bg-gray-900 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        
        <div className="relative z-10 flex items-center gap-3 font-black text-3xl tracking-wide text-white">
          <span className="w-10 h-10 rounded-lg bg-[#eaff96] flex items-center justify-center"><Bed size={24} className="text-gray-900" /></span>
          Dai Hotel PMS
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">Quản lý khách sạn<br/>thông minh & toàn diện.</h1>
          <p className="text-gray-400 text-lg">Hệ thống đồng bộ IoT thời gian thực dành riêng cho Quản trị viên.</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
          <div className="mb-10 text-center">
            <div className="w-16 h-16 bg-[#eaff96] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm"><User size={32} className="text-gray-900" /></div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="text-gray-500 font-medium">{isLoginMode ? 'Vui lòng đăng nhập để vào hệ thống' : 'Đăng ký tài khoản Quản trị mới'}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLoginMode && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Họ và Tên</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18}/>
                  <input type="text" value={fullName} onChange={e=>setFullName(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#eaff96] outline-none transition font-medium" placeholder="Trần Huỳnh Trọng Đài" />
                </div>
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Tài khoản</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18}/>
                <input type="text" value={username} onChange={e=>setUsername(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#eaff96] outline-none transition font-medium" placeholder="Tên đăng nhập" />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18}/>
                <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#eaff96] outline-none transition font-medium" placeholder="••••••" />
              </div>
            </div>
            
            {error && <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold flex items-center gap-2"><ShieldAlert size={16}/> {error}</div>}
            {successMsg && <div className="p-3 bg-green-50 border border-green-100 rounded-xl text-green-600 text-xs font-bold flex items-center gap-2"><Check size={16}/> {successMsg}</div>}

            <button type="submit" className={`w-full py-4 bg-[#eaff96] text-gray-900 rounded-xl font-black text-lg hover:brightness-95 transition shadow-sm mt-4 flex items-center justify-center gap-2`}>
              {isLoginMode ? 'Đăng Nhập' : 'Tạo Tài Khoản'} <ArrowLeft size={20} className="rotate-180" />
            </button>
          </form>

          <div className="mt-6 text-center text-sm font-medium text-gray-500">
            {isLoginMode ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
            <span onClick={() => {setIsLoginMode(!isLoginMode); setError(''); setSuccessMsg('');}} className="text-indigo-600 font-bold cursor-pointer hover:underline">
              {isLoginMode ? "Đăng ký ngay" : "Quay lại Đăng nhập"}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==========================================
// 5. MODULE: SERVICES (ĐÃ ĐỒNG BỘ STYLE DAI HOTEL)
// ==========================================
const ServicesModule = ({ bookings, fetchAllData }) => {
  const activeBookings = bookings.filter(b => b.status === 'In house')
  const [selectedOrder, setSelectedOrder] = useState(activeBookings.length > 0 ? activeBookings[0].order_id : null)
  
  const handleAddService = async (sname, price) => {
    if (!selectedOrder) return alert("Select guest!")
    try { 
      await axios.post('http://127.0.0.1:5000/api/services/add', { order_id: selectedOrder, service_name: sname, price: price }); 
      await fetchAllData(); 
      alert("Charged successfully!") 
    } catch (e) {}
  }
  
  const activeGuest = activeBookings.find(b => b.order_id === selectedOrder)
  
  return (
    <div className="animate-fade-in flex gap-8 h-[85vh]">
      {/* Panel Trái: Danh sách Khách */}
      <div className="w-1/3 bg-white rounded-3xl border border-gray-200 flex flex-col overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-100 bg-white">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Point of Sale</p>
          <h3 className="font-black text-2xl text-gray-800">In-House Guests</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-gray-50/50">
          {activeBookings.map(b => (
            <div key={b.order_id} onClick={() => setSelectedOrder(b.order_id)} className={`p-5 rounded-2xl cursor-pointer border-2 transition-all ${selectedOrder === b.order_id ? 'bg-white border-gray-900 shadow-md scale-[1.02]' : 'bg-white border-transparent hover:border-gray-200 hover:shadow-sm'}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-black text-lg text-gray-800">{b.guest_name}</span>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${selectedOrder === b.order_id ? 'bg-[#eaff96] text-gray-900' : 'bg-gray-100 text-gray-500'}`}>Room {b.room_number}</span>
              </div>
              <p className="text-xs font-bold text-gray-400 flex items-center gap-1"><CalendarIcon size={12}/> {b.check_in} - {b.check_out}</p>
            </div>
          ))}
          {activeBookings.length === 0 && <p className="text-center text-gray-400 font-bold mt-10">No active guests.</p>}
        </div>
      </div>
      
      {/* Panel Phải: Các Nút Tính Tiền */}
      <div className="w-2/3 bg-white rounded-3xl border border-gray-200 p-10 shadow-sm flex flex-col">
        {activeGuest ? (
          <div className="space-y-8 flex-1">
            <div className="border-b border-gray-100 pb-6">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Add POS Charges For</p>
              <h2 className="text-4xl font-black text-gray-900">{activeGuest.guest_name} <span className="text-gray-400 text-2xl">#{activeGuest.room_number}</span></h2>
            </div>
            
            <div className="grid grid-cols-2 gap-5">
              {[{ name: 'Spa & Massage', price: 50, icon: Activity, color: 'text-pink-500', bg: 'bg-pink-50' }, 
                { name: 'Laundry Service', price: 20, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' }, 
                { name: 'Airport Transfer', price: 100, icon: MapPin, color: 'text-purple-500', bg: 'bg-purple-50' }, 
                { name: 'In-Room Dining', price: 30, icon: Coffee, color: 'text-orange-500', bg: 'bg-orange-50' }].map(s => (
                <button key={s.name} onClick={() => handleAddService(s.name, s.price)} className="group border-2 border-gray-100 p-6 rounded-3xl flex items-center gap-6 text-left hover:border-gray-900 hover:shadow-lg transition-all bg-white">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${s.bg} ${s.color}`}>
                    <s.icon size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-gray-800 mb-1">{s.name}</h4>
                    <p className="text-gray-900 font-black text-xl">${s.price.toFixed(2)}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4"><ConciergeBell size={40} className="text-gray-300"/></div>
            <h3 className="text-2xl font-black text-gray-800 mb-2">No Guest Selected</h3>
            <p className="font-medium">Please select an in-house guest from the left panel.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// 7. MODULE: SETTINGS (CÀI ĐẶT HỆ THỐNG & ĐỔI MÀU)
// ==========================================
const SettingsView = ({ isDarkMode, setIsDarkMode, accentColor, setAccentColor, setAccentText }) => {
  const [activeTab, setActiveTab] = useState('appearance');

  // Danh sách các bảng màu để đổi
  const colors = [
    { hex: '#eaff96', text: '#111827', name: 'Lime' },
    { hex: '#3b82f6', text: '#ffffff', name: 'Blue' },
    { hex: '#a855f7', text: '#ffffff', name: 'Purple' },
    { hex: '#f97316', text: '#ffffff', name: 'Orange' }
  ];

  return (
    <div className="animate-fade-in flex gap-8 h-[85vh]">
      <div className="w-1/4 bg-white rounded-3xl border border-gray-200 flex flex-col overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-100 bg-white">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Preferences</p>
          <h3 className="font-black text-2xl text-gray-800">Settings</h3>
        </div>
        <div className="flex-1 p-4 space-y-2 bg-gray-50/50">
          {[
            { id: 'appearance', icon: Moon, label: 'Appearance', desc: 'Dark mode, theme' },
            { id: 'general', icon: Globe, label: 'General', desc: 'Language, timezone' },
            { id: 'security', icon: Shield, label: 'Security', desc: 'Password, 2FA' }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border-2 text-left ${activeTab === tab.id ? 'bg-white border-gray-900 shadow-md scale-[1.02]' : 'bg-transparent border-transparent hover:bg-white hover:border-gray-200 hover:shadow-sm'}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeTab === tab.id ? 'bg-gray-900 text-[#eaff96]' : 'bg-gray-100 text-gray-500'}`}><tab.icon size={20} /></div>
              <div>
                <h4 className={`font-black ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-600'}`}>{tab.label}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{tab.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="w-3/4 bg-white rounded-3xl border border-gray-200 p-10 shadow-sm overflow-y-auto custom-scrollbar">
        {activeTab === 'appearance' && (
          <div className="space-y-8 animate-fade-in">
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-3xl font-black text-gray-900">Appearance</h2>
              <p className="text-gray-500 font-medium mt-2">Tùy chỉnh giao diện làm việc của hệ thống PMS.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-black text-gray-800 mb-4">Theme Mode</h3>
              <div className="grid grid-cols-2 gap-6">
                <button onClick={() => setIsDarkMode(false)} className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-4 transition-all ${!isDarkMode ? 'border-gray-900 bg-gray-50 shadow-lg scale-[1.02]' : 'border-gray-200 hover:border-gray-400'}`}>
                  <div className="w-20 h-20 bg-white rounded-full border border-gray-200 flex items-center justify-center shadow-sm"><Sun size={32} className="text-yellow-500"/></div>
                  <h4 className="font-black text-lg text-gray-800">Light Mode</h4>
                </button>
                <button onClick={() => setIsDarkMode(true)} className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-4 transition-all ${isDarkMode ? 'border-[#eaff96] bg-gray-900 shadow-lg scale-[1.02]' : 'border-gray-200 hover:border-gray-900 bg-gray-900 hover:shadow-xl'}`}>
                  <div className="w-20 h-20 bg-gray-800 rounded-full border border-gray-700 flex items-center justify-center shadow-inner"><Moon size={32} className="text-[#eaff96]"/></div>
                  <h4 className={`font-black text-lg ${isDarkMode ? 'text-[#eaff96]' : 'text-white'}`}>Dark Mode</h4>
                </button>
              </div>
            </div>

            {/* BẢNG ĐỔI MÀU ACCENT ĐỘNG */}
            <div>
              <h3 className="text-lg font-black text-gray-800 mb-4">Accent Color</h3>
              <div className="flex gap-4">
                {colors.map(c => (
                  <button 
                    key={c.hex} 
                    onClick={() => { setAccentColor(c.hex); setAccentText(c.text); }}
                    className={`w-14 h-14 rounded-full border-4 shadow-md transition-all duration-300 ${accentColor === c.hex ? 'border-gray-900 ring-4 ring-gray-200 scale-110' : 'border-transparent hover:scale-110 opacity-80 hover:opacity-100'}`}
                    style={{ backgroundColor: c.hex }}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// 6. MAIN COMPONENT (APP)
// ==========================================
function App() {
  const [activeTab, setActiveTab] = useState('dashboard') 
  // Thêm biến kiểm soát quyền đăng nhập
// STATE BẢO MẬT & ĐĂNG NHẬP
  const [currentUser, setCurrentUser] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [accentColor, setAccentColor] = useState('#eaff96')
  const [accentText, setAccentText] = useState('#111827')
  const [roomsData, setRoomsData] = useState([])
  const [dbRoomConfigs, setDbRoomConfigs] = useState({})
  const [bookingsData, setBookingsData] = useState([])
  // Thêm bộ đếm thời gian thực (Realtime Clock)
  const [currentTime, setCurrentTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const fetchAllData = async () => {
    try {
      const resConfig = await axios.get('http://127.0.0.1:5000/api/rooms/configs')
      if (resConfig.data.status === 'success') setDbRoomConfigs(resConfig.data.data)
      const resBook = await axios.get('http://127.0.0.1:5000/api/bookings')
      if (resBook.data.status === 'success') setBookingsData(resBook.data.data)
    } catch (e) { }
  }

  useEffect(() => { fetchAllData() }, [])

  useEffect(() => {
    const fetchRealtimeData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:5000/api/sensors/latest')
        if (response.data.status === 'success') setRoomsData(response.data.data)
      } catch (error) {}
    }
    fetchRealtimeData()
    const interval = setInterval(fetchRealtimeData, 1000)
    return () => clearInterval(interval)
  }, [])

  const sendDeviceCommand = async (floor, room, device, command) => {
    try { await axios.post('http://127.0.0.1:5000/api/control', { floor, room, device, command }) } catch (error) {}
  }

  const handleUpdateConfig = (roomNum, newConfig) => { 
    setDbRoomConfigs(prev => ({ 
      ...prev, 
      [roomNum]: {
        ...prev[roomNum],
        price: newConfig.price,
        reservationStatus: newConfig.reservation_status,
        roomStatus: newConfig.room_status,
        returnStatus: newConfig.return_status,
        foStatus: newConfig.fo_status,
        roomClass: newConfig.room_class,
        roomCapacity: newConfig.room_capacity,
        bedType: newConfig.bed_type,
        amenities: newConfig.amenities,
        img: newConfig.main_image
      } 
    })) 
  }

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'reservation', icon: CalendarCheck, label: 'Reservation' },
  { id: 'services', icon: ConciergeBell, label: 'Guest Services' },
  { id: 'rooms', icon: Bed, label: 'Rooms Management' }, 
  { id: 'reviews', icon: Star, label: 'Reviews' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' } // <-- Phải khớp với tên đã import ở trên
]

// TÌM VÀ THAY THẾ BIẾN AVAILABLEROOMSFORBOOKING TRONG COMPONENT APP CHÍNH
  const availableRoomsForBooking = roomsData.map(room => {
    const cleanNum = room.RoomNumber.replace('room', ''), dbConfig = dbRoomConfigs[cleanNum] || {}
    const num = parseInt(cleanNum), type = num % 4 === 1 ? 'Deluxe' : num % 4 === 2 ? 'Suite' : num % 4 === 3 ? 'Family' : 'Standard'
    const floor = cleanNum.length === 3 ? cleanNum.substring(0, 1) : cleanNum.substring(0, 2)
    
    // Đồng bộ trạng thái trống chính xác
    const isReserved = dbConfig.reservationStatus === 'Reserved'
    return { cleanNum, isReserved, type, floor, price: dbConfig.price || (type === 'Standard' ? 100 : type === 'Deluxe' ? 150 : type === 'Suite' ? 250 : 200) }
  }).filter(r => !r.isReserved).sort((a, b) => parseInt(a.cleanNum, 10) - parseInt(b.cleanNum, 10))
// CHẶN ĐĂNG NHẬP: NẾU CHƯA ĐĂNG NHẬP THÌ HIỂN THỊ MÀN HÌNH LOGIN
  if (!currentUser) {
    return <LoginView onLogin={(name) => setCurrentUser(name)} />;
  }
  return (
    <div className="flex h-screen bg-[#fafafa] text-gray-800 font-sans overflow-hidden">
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="h-20 flex items-center px-8"><div className="flex items-center gap-3 font-black text-xl tracking-wide text-gray-800"><span className="w-8 h-8 rounded-lg bg-[#eaff96] flex items-center justify-center"><Bed size={18} className="text-gray-900" /></span>Dai Hotel</div></div>
<nav className="flex-1 px-5 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-gray-900 text-[#eaff96] shadow-md scale-[1.02]' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}>
                <div className="flex items-center gap-3"><item.icon size={20} strokeWidth={isActive ? 2.5 : 2} /><span className={`text-sm ${isActive ? 'font-black' : 'font-bold'}`}>{item.label}</span></div>
              </button>
            )
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden relative">
<header className="h-20 bg-[#fafafa] flex items-center justify-between px-8 z-10 sticky top-0">
  {/* Khu vực hiển thị Đồng hồ */}
  <div className="flex flex-col">
    <span className="text-sm font-black text-gray-800 tracking-wide">
      {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
    <span className="text-xs font-bold text-gray-400">
      {currentTime.toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
    </span>
  </div>

<div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Avatar tự động tạo hình dựa trên tên currentUser */}
            <img src={`https://ui-avatars.com/api/?name=${currentUser}&background=1f2937&color=fff`} alt="User" className="avatar" style={{ borderRadius: '50%', width: '40px', height: '40px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              {/* Hiển thị tên động lấy từ Database */}
              <span className="user-name" style={{ fontWeight: 'bold', fontSize: '14px' }}>{currentUser}</span>
              <span style={{ fontSize: '10px', color: '#9ca3af' }}>Quản trị viên</span>
            </div>
            {/* Nút đăng xuất sẽ xóa trắng biến currentUser */}
            <button 
              onClick={() => setCurrentUser(null)} 
              style={{ padding: '6px 10px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold', marginLeft: '4px' }}
            >
              Đăng xuất
            </button>
          </div>
        </header>
<main className="flex-1 p-8 overflow-y-auto relative z-0">
          {/* CỖ MÁY CSS MA THUẬT NÂNG CẤP */}
          {/* CỖ MÁY CSS MA THUẬT NÂNG CẤP */}
          <style>{`
            /* 1. DARK MODE CHUNG (Chạy trước) */
            ${isDarkMode ? `
              .bg-white { background-color: #111827 !important; border-color: #1f2937 !important; }
              .bg-\\[\\#fafafa\\] { background-color: #030712 !important; }
              .bg-gray-50, .bg-gray-50\\/50, .bg-gray-50\\/80, .bg-gray-50\\/30 { background-color: #1f2937 !important; }
              .bg-gray-100, .bg-gray-100\\/50, .bg-gray-100\\/80 { background-color: #374151 !important; border-color: #374151 !important;}
              .bg-gray-900 { background-color: #000000 !important; }
              .text-gray-900, .text-gray-800 { color: #f9fafb !important; }
              .text-gray-700, .text-gray-600 { color: #d1d5db !important; }
              .text-gray-500, .text-gray-400 { color: #9ca3af !important; }
              .border-gray-100, .border-gray-200 { border-color: #374151 !important; }
              
              /* FIX LỖI TÀNG HÌNH CHỮ Ở CÁC THẺ SMART IOT VÀ ALERTS */
              .from-orange-50, .from-blue-50, .from-green-50, .from-purple-50 {
                background-image: none !important; /* Tắt dải lụa sáng */
                background-color: #1f2937 !important; /* Đổi thành nền xám đậm */
              }
              .border-orange-100, .border-blue-100, .border-green-100, .border-purple-100, .border-red-100 {
                border-color: #374151 !important;
              }
              .bg-red-50\\/50, .bg-red-100\\/50 { background-color: #1f2937 !important; }
              .text-red-800 { color: #fca5a5 !important; }
              .divide-red-100\\/50 > :not([hidden]) ~ :not([hidden]) { border-color: #374151 !important; }
            ` : ''}

            /* 2. ĐỔI MÀU ACCENT (Chạy sau cùng để ghi đè Dark Mode, bảo vệ màu chữ) */
            :root {
              --accent: ${accentColor};
              --accent-text: ${accentText};
            }
            .bg-\\[\\#eaff96\\] { background-color: var(--accent) !important; }
            .text-\\[\\#eaff96\\] { color: var(--accent) !important; }
            .border-\\[\\#eaff96\\], .border-\\[\\#d4eb71\\] { border-color: var(--accent) !important; }
            .focus\\:ring-\\[\\#eaff96\\]:focus { --tw-ring-color: var(--accent) !important; }

            /* Lá chắn thép: Ép chữ bên trong khối màu tuân theo --accent-text */
            .bg-\\[\\#eaff96\\], .bg-\\[\\#eaff96\\] *, .bg-\\[\\#eaff96\\] p, .bg-\\[\\#eaff96\\] span, .bg-\\[\\#eaff96\\] svg {
              color: var(--accent-text) !important;
            }
          `}</style>

          {activeTab === 'dashboard' && <DashboardView onNewBooking={() => setActiveTab('reservation')} roomsData={roomsData} bookingsData={bookingsData} customConfigs={dbRoomConfigs} />}
          {activeTab === 'reservation' && <ReservationModule bookings={bookingsData} availableRooms={availableRoomsForBooking} fetchAllData={fetchAllData} />}
          {activeTab === 'services' && <ServicesModule bookings={bookingsData} fetchAllData={fetchAllData} />}
          {activeTab === 'reviews' && <ReviewsView />}
          {activeTab === 'rooms' && <RoomsMergedIoTView rooms={roomsData} bookings={bookingsData} sendCommand={sendDeviceCommand} customConfigs={dbRoomConfigs} updateCustomConfig={handleUpdateConfig} />}
          
          {/* TRUYỀN DỮ LIỆU ĐỔI MÀU VÀO SETTINGS */}
          {activeTab === 'settings' && <SettingsView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} accentColor={accentColor} setAccentColor={setAccentColor} setAccentText={setAccentText} />}
        </main>
      </div>
    </div>
  )
}

export default App