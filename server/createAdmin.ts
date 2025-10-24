
import bcrypt from 'bcryptjs';
import { storage } from './storage';

async function createAdmin() {
  const username = 'admin';
  const password = 'admin123'; // قم بتغيير كلمة المرور بعد أول تسجيل دخول
  
  const hashedPassword = await bcrypt.hash(password, 10);
  
  try {
    await storage.createAdmin({
      username,
      password: hashedPassword,
    });
    console.log('تم إنشاء حساب المسؤول بنجاح');
    console.log('اسم المستخدم:', username);
    console.log('كلمة المرور:', password);
  } catch (error) {
    console.error('خطأ في إنشاء حساب المسؤول:', error);
  }
  
  process.exit(0);
}

createAdmin();
