const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 8803;

app.use(cors());
app.use(express.json());

const getToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const getCurrentTime = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
};

const pets = [
  {
    id: 1,
    name: '旺财',
    type: 'dog',
    typeName: '狗狗',
    breed: '金毛',
    age: 3,
    gender: '公',
    weight: '28kg',
    ownerId: 1,
    ownerName: '张先生',
    ownerPhone: '138****1234',
    checkInDate: getToday(),
    roomNumber: 'A-101',
    bedId: 1,
    specialNote: '对鸡肉过敏，请勿喂食鸡肉类零食'
  },
  {
    id: 2,
    name: '咪咪',
    type: 'cat',
    typeName: '猫咪',
    breed: '英短',
    age: 2,
    gender: '母',
    weight: '4.5kg',
    ownerId: 1,
    ownerName: '张先生',
    ownerPhone: '138****1234',
    checkInDate: getToday(),
    roomNumber: 'B-203',
    bedId: 8,
    specialNote: '比较胆小，需要安静环境'
  },
  {
    id: 3,
    name: '豆豆',
    type: 'dog',
    typeName: '狗狗',
    breed: '柯基',
    age: 4,
    gender: '公',
    weight: '12kg',
    ownerId: 2,
    ownerName: '李女士',
    ownerPhone: '139****5678',
    checkInDate: getToday(),
    roomNumber: 'A-102',
    bedId: 2,
    specialNote: '每天需要两次遛弯，每次30分钟以上'
  },
  {
    id: 4,
    name: '小白',
    type: 'rabbit',
    typeName: '兔子',
    breed: '垂耳兔',
    age: 1,
    gender: '公',
    weight: '2.3kg',
    ownerId: 3,
    ownerName: '王同学',
    ownerPhone: '137****9012',
    checkInDate: getToday(),
    roomNumber: 'C-301',
    bedId: 12,
    specialNote: '每天需要新鲜牧草，避免阳光直射'
  },
  {
    id: 5,
    name: '大黄',
    type: 'dog',
    typeName: '狗狗',
    breed: '柴犬',
    age: 5,
    gender: '公',
    weight: '15kg',
    ownerId: 4,
    ownerName: '赵先生',
    ownerPhone: '136****3456',
    checkInDate: getToday(),
    roomNumber: 'A-103',
    bedId: 3,
    specialNote: '吃饭比较慢，不要催促'
  },
  {
    id: 6,
    name: '花花',
    type: 'cat',
    typeName: '猫咪',
    breed: '布偶',
    age: 3,
    gender: '母',
    weight: '5kg',
    ownerId: 5,
    ownerName: '陈女士',
    ownerPhone: '135****7890',
    checkInDate: getToday(),
    roomNumber: 'B-201',
    bedId: 6,
    specialNote: '毛发较长，每天需要梳毛'
  },
  {
    id: 7,
    name: '球球',
    type: 'dog',
    typeName: '狗狗',
    breed: '比熊',
    age: 2,
    gender: '母',
    weight: '6kg',
    ownerId: 6,
    ownerName: '刘女士',
    ownerPhone: '134****2345',
    checkInDate: getToday(),
    roomNumber: 'A-104',
    bedId: 4,
    specialNote: '喜欢玩球，性格活泼'
  },
  {
    id: 8,
    name: '小黑',
    type: 'cat',
    typeName: '猫咪',
    breed: '田园猫',
    age: 4,
    gender: '公',
    weight: '5.5kg',
    ownerId: 7,
    ownerName: '孙先生',
    ownerPhone: '133****6789',
    checkInDate: getToday(),
    roomNumber: 'B-202',
    bedId: 7,
    specialNote: '身体很健康，适应能力强'
  },
  {
    id: 9,
    name: '毛毛',
    type: 'other',
    typeName: '其他',
    breed: '荷兰猪',
    age: 1,
    gender: '母',
    weight: '1.2kg',
    ownerId: 8,
    ownerName: '周同学',
    ownerPhone: '132****0123',
    checkInDate: getToday(),
    roomNumber: 'C-302',
    bedId: 13,
    specialNote: '需要每天补充维生素C'
  }
];

const rooms = [
  { id: 1, zone: 'A', name: '大型犬区', totalBeds: 5, bedType: 'dog-large' },
  { id: 2, zone: 'B', name: '猫咪专区', totalBeds: 6, bedType: 'cat' },
  { id: 3, zone: 'C', name: '小宠专区', totalBeds: 4, bedType: 'small' },
  { id: 4, zone: 'A', name: '小型犬区', totalBeds: 5, bedType: 'dog-small' }
];

const beds = [];
rooms.forEach(room => {
  for (let i = 1; i <= room.totalBeds; i++) {
    beds.push({
      id: beds.length + 1,
      roomId: room.id,
      zone: room.zone,
      number: `${room.zone}-${String(100 + i * 2 - 1).padStart(3, '0')}`,
      type: room.bedType,
      occupied: false,
      petId: null
    });
  }
});

pets.forEach(pet => {
  const bed = beds.find(b => b.id === pet.bedId);
  if (bed) {
    bed.occupied = true;
    bed.petId = pet.id;
  }
});

const today = getToday();
const careRecords = [];

const generateMealRecords = (petId) => {
  const mealTimes = [
    { time: '07:30', meal: '早餐', completed: true, skipped: false, note: '' },
    { time: '12:30', meal: '午餐', completed: Math.random() > 0.3, skipped: false, note: '' },
    { time: '18:30', meal: '晚餐', completed: false, skipped: false, note: '' }
  ];
  mealTimes.forEach(m => {
    careRecords.push({
      id: careRecords.length + 1,
      petId,
      date: today,
      type: 'feed',
      typeName: '喂食',
      subtype: m.meal,
      time: m.time,
      completed: m.completed,
      skipped: m.skipped,
      note: m.note,
      createdAt: m.completed ? `${today} ${m.time}` : null,
      createdBy: m.completed ? '看护员小王' : null
    });
  });
};

const generateWalkRecords = (petId, petType) => {
  if (petType === 'dog') {
    const walkTimes = [
      { time: '08:30', duration: '30分钟', completed: true, note: '' },
      { time: '16:00', duration: '40分钟', completed: Math.random() > 0.5, note: '' }
    ];
    walkTimes.forEach(w => {
      careRecords.push({
        id: careRecords.length + 1,
        petId,
        date: today,
        type: 'walk',
        typeName: '遛弯',
        time: w.time,
        duration: w.duration,
        completed: w.completed,
        skipped: false,
        note: w.note,
        createdAt: w.completed ? `${today} ${w.time}` : null,
        createdBy: w.completed ? '看护员小李' : null
      });
    });
  }
};

const generateGroomRecords = (petId) => {
  const groomTimes = [
    { time: '10:00', completed: Math.random() > 0.4, note: '' },
    { time: '15:00', completed: false, note: '' }
  ];
  groomTimes.forEach(g => {
    careRecords.push({
      id: careRecords.length + 1,
      petId,
      date: today,
      type: 'groom',
      typeName: '梳毛',
      time: g.time,
      completed: g.completed,
      skipped: false,
      note: g.note,
      createdAt: g.completed ? `${today} ${g.time}` : null,
      createdBy: g.completed ? '看护员小王' : null
    });
  });
};

pets.forEach(pet => {
  generateMealRecords(pet.id);
  generateWalkRecords(pet.id, pet.type);
  generateGroomRecords(pet.id);
});

careRecords.push({
  id: careRecords.length + 1,
  petId: 2,
  date: today,
  type: 'special',
  typeName: '特殊情况',
  subtype: '应激',
  time: '09:15',
  completed: true,
  skipped: false,
  isSpecial: true,
  note: '刚到新环境有些紧张，躲在角落，已放置熟悉的毯子安抚',
  createdAt: `${today} 09:15`,
  createdBy: '看护员小王'
});

careRecords.push({
  id: careRecords.length + 1,
  petId: 5,
  date: today,
  type: 'special',
  typeName: '特殊情况',
  subtype: '挑食',
  time: '07:45',
  completed: true,
  skipped: false,
  isSpecial: true,
  note: '早餐只吃了一半，已添加少许鸡胸肉拌入，后续继续观察',
  createdAt: `${today} 07:45`,
  createdBy: '看护员小李'
});

const petOwners = [
  { id: 1, name: '张先生', phone: '138****1234', pets: [1, 2] },
  { id: 2, name: '李女士', phone: '139****5678', pets: [3] },
  { id: 3, name: '王同学', phone: '137****9012', pets: [4] },
  { id: 4, name: '赵先生', phone: '136****3456', pets: [5] },
  { id: 5, name: '陈女士', phone: '135****7890', pets: [6] },
  { id: 6, name: '刘女士', phone: '134****2345', pets: [7] },
  { id: 7, name: '孙先生', phone: '133****6789', pets: [8] },
  { id: 8, name: '周同学', phone: '132****0123', pets: [9] }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '宠物寄养管理系统后端服务运行正常', port: PORT });
});

app.get('/api/pets', (req, res) => {
  const { ownerId } = req.query;
  let result = pets;
  if (ownerId) {
    result = pets.filter(p => p.ownerId === parseInt(ownerId));
  }
  res.json({
    code: 200,
    message: 'success',
    data: result
  });
});

app.get('/api/pets/:id', (req, res) => {
  const pet = pets.find(p => p.id === parseInt(req.params.id));
  if (!pet) {
    return res.status(404).json({ code: 404, message: '宠物不存在' });
  }
  res.json({ code: 200, message: 'success', data: pet });
});

app.get('/api/pets/:id/today-records', (req, res) => {
  const petId = parseInt(req.params.id);
  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ code: 404, message: '宠物不存在' });
  }

  const records = careRecords.filter(r => r.petId === petId && r.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));

  const meals = records.filter(r => r.type === 'feed');
  const walks = records.filter(r => r.type === 'walk');
  const grooms = records.filter(r => r.type === 'groom');
  const specials = records.filter(r => r.type === 'special');

  res.json({
    code: 200,
    message: 'success',
    data: {
      pet,
      date: today,
      summary: {
        meals: { total: meals.length, done: meals.filter(m => m.completed).length },
        walks: { total: walks.length, done: walks.filter(w => w.completed).length },
        grooms: { total: grooms.length, done: grooms.filter(g => g.completed).length },
        specials: specials.length
      },
      meals,
      walks,
      grooms,
      specials,
      timeline: records
    }
  });
});

app.post('/api/records', (req, res) => {
  const { petId, type, subtype, time, note } = req.body;

  if (!petId || !type) {
    return res.status(400).json({ code: 400, message: '缺少必要参数' });
  }

  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ code: 404, message: '宠物不存在' });
  }

  const typeMap = {
    feed: '喂食',
    walk: '遛弯',
    groom: '梳毛',
    special: '特殊情况'
  };

  const record = {
    id: careRecords.length + 1,
    petId,
    date: today,
    type,
    typeName: typeMap[type] || type,
    subtype: subtype || null,
    time: time || getCurrentTime(),
    completed: true,
    skipped: false,
    isSpecial: type === 'special',
    note: note || '',
    createdAt: `${today} ${getCurrentTime()}`,
    createdBy: '看护员操作'
  };

  careRecords.push(record);

  res.json({
    code: 200,
    message: '记录创建成功',
    data: record
  });
});

app.put('/api/records/:id', (req, res) => {
  const recordId = parseInt(req.params.id);
  const index = careRecords.findIndex(r => r.id === recordId);

  if (index === -1) {
    return res.status(404).json({ code: 404, message: '记录不存在' });
  }

  const { completed, skipped, note, time } = req.body;
  const record = careRecords[index];

  if (completed !== undefined) record.completed = completed;
  if (skipped !== undefined) record.skipped = skipped;
  if (note !== undefined) record.note = note;
  if (time !== undefined) record.time = time;

  if (record.completed && !record.createdAt) {
    record.createdAt = `${today} ${getCurrentTime()}`;
    record.createdBy = '看护员操作';
  }

  res.json({
    code: 200,
    message: '记录更新成功',
    data: record
  });
});

app.post('/api/pets/:id/quick-action', (req, res) => {
  const petId = parseInt(req.params.id);
  const { action, subAction } = req.body;

  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ code: 404, message: '宠物不存在' });
  }

  const typeMap = {
    feed: { type: 'feed', typeName: '喂食' },
    walk: { type: 'walk', typeName: '遛弯' },
    groom: { type: 'groom', typeName: '梳毛' }
  };

  if (!typeMap[action]) {
    return res.status(400).json({ code: 400, message: '无效的操作类型' });
  }

  const typeInfo = typeMap[action];
  const currentTime = getCurrentTime();

  const existingRecord = careRecords.find(r =>
    r.petId === petId &&
    r.type === action &&
    r.date === today &&
    !r.completed
  );

  let record;
  if (existingRecord) {
    existingRecord.completed = true;
    existingRecord.time = currentTime;
    existingRecord.createdAt = `${today} ${currentTime}`;
    existingRecord.createdBy = '看护员操作';
    if (subAction) existingRecord.subtype = subAction;
    record = existingRecord;
  } else {
    record = {
      id: careRecords.length + 1,
      petId,
      date: today,
      type: typeInfo.type,
      typeName: typeInfo.typeName,
      subtype: subAction || null,
      time: currentTime,
      completed: true,
      skipped: false,
      note: '',
      createdAt: `${today} ${currentTime}`,
      createdBy: '看护员操作'
    };
    careRecords.push(record);
  }

  res.json({
    code: 200,
    message: `${typeInfo.typeName}操作成功`,
    data: record
  });
});

app.post('/api/pets/:id/mark-special', (req, res) => {
  const petId = parseInt(req.params.id);
  const { type, note } = req.body;

  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ code: 404, message: '宠物不存在' });
  }

  if (!type) {
    return res.status(400).json({ code: 400, message: '请选择特殊情况类型' });
  }

  const currentTime = getCurrentTime();
  const record = {
    id: careRecords.length + 1,
    petId,
    date: today,
    type: 'special',
    typeName: '特殊情况',
    subtype: type,
    time: currentTime,
    completed: true,
    skipped: false,
    isSpecial: true,
    note: note || '',
    createdAt: `${today} ${currentTime}`,
    createdBy: '看护员操作'
  };

  careRecords.push(record);

  res.json({
    code: 200,
    message: `已标记${type}`,
    data: record
  });
});

app.get('/api/owners', (req, res) => {
  res.json({ code: 200, message: 'success', data: petOwners });
});

app.get('/api/owners/:id', (req, res) => {
  const owner = petOwners.find(o => o.id === parseInt(req.params.id));
  if (!owner) {
    return res.status(404).json({ code: 404, message: '宠物主人不存在' });
  }
  const ownerPets = pets.filter(p => p.ownerId === owner.id);
  res.json({
    code: 200,
    message: 'success',
    data: { ...owner, pets: ownerPets }
  });
});

const typeNameMap = {
  dog: '狗狗',
  cat: '猫咪',
  rabbit: '兔子',
  other: '其他'
};

const typeBedPreference = {
  dog: ['dog-large', 'dog-small'],
  cat: ['cat'],
  rabbit: ['small'],
  other: ['small']
};

app.post('/api/pets', (req, res) => {
  const { name, type, breed, age, gender, weight, ownerName, ownerPhone, specialNote } = req.body;

  if (!name || !type || !breed || age === undefined || age === null || !gender || !weight || !ownerName || !ownerPhone) {
    return res.status(400).json({ code: 400, message: '请填写所有必填字段：名字、类型、品种、年龄、性别、体重、主人姓名、主人电话' });
  }

  if (!typeNameMap[type]) {
    return res.status(400).json({ code: 400, message: '无效的宠物类型，可选值：dog、cat、rabbit、other' });
  }

  const availableBeds = beds.filter(b => !b.occupied);
  if (availableBeds.length === 0) {
    return res.status(400).json({ code: 400, message: '抱歉，当前没有空余床位，无法办理入住' });
  }

  const preferredTypes = typeBedPreference[type] || [];
  let assignedBed = availableBeds.find(b => preferredTypes.includes(b.type));
  if (!assignedBed) {
    assignedBed = availableBeds[0];
  }

  let owner = petOwners.find(o => o.name === ownerName && o.phone === ownerPhone);
  let ownerId;
  if (owner) {
    ownerId = owner.id;
  } else {
    ownerId = petOwners.length + 1;
    const newOwner = {
      id: ownerId,
      name: ownerName,
      phone: ownerPhone,
      pets: []
    };
    petOwners.push(newOwner);
    owner = newOwner;
  }

  const newPetId = pets.length > 0 ? Math.max(...pets.map(p => p.id)) + 1 : 1;
  const newPet = {
    id: newPetId,
    name,
    type,
    typeName: typeNameMap[type],
    breed,
    age: parseInt(age),
    gender,
    weight,
    ownerId,
    ownerName,
    ownerPhone,
    checkInDate: getToday(),
    roomNumber: assignedBed.number,
    bedId: assignedBed.id,
    specialNote: specialNote || ''
  };
  pets.push(newPet);

  assignedBed.occupied = true;
  assignedBed.petId = newPetId;

  owner.pets.push(newPetId);

  generateMealRecords(newPetId);
  generateWalkRecords(newPetId, type);
  generateGroomRecords(newPetId);

  res.json({
    code: 200,
    message: '宠物办理入住成功',
    data: newPet
  });
});

app.get('/api/dashboard/capacity', (req, res) => {
  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(b => b.occupied).length;
  const availableBeds = totalBeds - occupiedBeds;
  const occupancyRate = ((occupiedBeds / totalBeds) * 100).toFixed(1);
  const isFull = availableBeds === 0;
  const isWarning = availableBeds <= 2;

  const roomStats = rooms.map(room => {
    const roomBeds = beds.filter(b => b.roomId === room.id);
    const occupied = roomBeds.filter(b => b.occupied).length;
    const total = roomBeds.length;
    const available = total - occupied;
    return {
      ...room,
      total,
      occupied,
      available,
      rate: ((occupied / total) * 100).toFixed(1),
      status: available === 0 ? 'full' : available <= 1 ? 'warning' : 'available'
    };
  });

  const todayCheckIns = pets.filter(p => p.checkInDate === today).length;
  const todaySpecials = careRecords.filter(r => r.date === today && r.type === 'special').length;

  res.json({
    code: 200,
    message: 'success',
    data: {
      date: today,
      totalBeds,
      occupiedBeds,
      availableBeds,
      occupancyRate,
      isFull,
      isWarning,
      roomStats,
      todayCheckIns,
      todaySpecials,
      totalPets: pets.length
    }
  });
});

app.get('/api/dashboard/pet-types', (req, res) => {
  const typeCount = {};
  const typeNameMap = {};

  pets.forEach(pet => {
    typeCount[pet.type] = (typeCount[pet.type] || 0) + 1;
    typeNameMap[pet.type] = pet.typeName;
  });

  const total = pets.length;
  const typeStats = Object.keys(typeCount).map(type => ({
    type,
    name: typeNameMap[type],
    count: typeCount[type],
    percent: ((typeCount[type] / total) * 100).toFixed(1)
  })).sort((a, b) => b.count - a.count);

  const breedCount = {};
  pets.forEach(pet => {
    breedCount[pet.breed] = (breedCount[pet.breed] || 0) + 1;
  });
  const breedStats = Object.keys(breedCount).map(breed => ({
    breed,
    count: breedCount[breed],
    percent: ((breedCount[breed] / total) * 100).toFixed(1)
  })).sort((a, b) => b.count - a.count);

  res.json({
    code: 200,
    message: 'success',
    data: {
      total,
      typeStats,
      breedStats
    }
  });
});

app.get('/api/dashboard/beds', (req, res) => {
  const bedDetails = beds.map(bed => {
    const pet = bed.petId ? pets.find(p => p.id === bed.petId) : null;
    return {
      ...bed,
      pet: pet ? {
        id: pet.id,
        name: pet.name,
        type: pet.type,
        typeName: pet.typeName,
        breed: pet.breed
      } : null
    };
  });

  res.json({
    code: 200,
    message: 'success',
    data: bedDetails
  });
});

app.get('/api/dashboard/today-overview', (req, res) => {
  const todayRecords = careRecords.filter(r => r.date === today);
  const totalRecords = todayRecords.length;
  const completedRecords = todayRecords.filter(r => r.completed).length;
  const specialRecords = todayRecords.filter(r => r.type === 'special');

  const feedRecords = todayRecords.filter(r => r.type === 'feed');
  const walkRecords = todayRecords.filter(r => r.type === 'walk');
  const groomRecords = todayRecords.filter(r => r.type === 'groom');

  const hourlyStats = {};
  for (let i = 6; i <= 22; i++) {
    hourlyStats[`${String(i).padStart(2, '0')}:00`] = {
      feed: 0,
      walk: 0,
      groom: 0,
      special: 0
    };
  }

  todayRecords.forEach(r => {
    const hour = r.time.split(':')[0] + ':00';
    if (hourlyStats[hour]) {
      hourlyStats[hour][r.type] = (hourlyStats[hour][r.type] || 0) + 1;
    }
  });

  res.json({
    code: 200,
    message: 'success',
    data: {
      date: today,
      totalRecords,
      completedRecords,
      completionRate: totalRecords > 0 ? ((completedRecords / totalRecords) * 100).toFixed(1) : 0,
      stats: {
        feed: { total: feedRecords.length, done: feedRecords.filter(r => r.completed).length },
        walk: { total: walkRecords.length, done: walkRecords.filter(r => r.completed).length },
        groom: { total: groomRecords.length, done: groomRecords.filter(r => r.completed).length },
        special: specialRecords.length
      },
      specialRecords,
      hourlyStats
    }
  });
});

app.use((req, res) => {
  res.status(404).json({ code: 404, message: '接口不存在' });
});

app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`🐾 宠物寄养管理系统后端服务已启动`);
  console.log(`📍 服务地址: http://localhost:${PORT}`);
  console.log(`✅ 健康检查: http://localhost:${PORT}/api/health`);
  console.log(`========================================`);
  console.log(`主要接口:`);
  console.log(`  GET  /api/pets                      - 宠物列表`);
  console.log(`  POST /api/pets                      - 新增宠物/办理入住`);
  console.log(`  GET  /api/pets/:id/today-records    - 宠物当日记录`);
  console.log(`  POST /api/records                   - 创建记录`);
  console.log(`  POST /api/pets/:id/quick-action     - 快捷操作`);
  console.log(`  POST /api/pets/:id/mark-special     - 标记特殊情况`);
  console.log(`  GET  /api/dashboard/capacity        - 寄养容量统计`);
  console.log(`  GET  /api/dashboard/pet-types       - 宠物类型占比`);
  console.log(`  GET  /api/dashboard/beds            - 床位详情`);
  console.log(`========================================`);
});
