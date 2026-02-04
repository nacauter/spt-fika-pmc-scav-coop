// Скрипт сборки для SPT Fika Mod PMC/SCAV
const fs = require('fs');
const path = require('path');

// Функция для копирования файлов
function copyFile(source, target) {
  fs.copyFileSync(source, target);
  console.log(`Скопирован: ${source} -> ${target}`);
}

// Функция для рекурсивного копирования директории
function copyDir(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }
  
  const files = fs.readdirSync(source);
  files.forEach(file => {
    const sourcePath = path.join(source, file);
    const targetPath = path.join(target, file);
    
    const stats = fs.statSync(sourcePath);
    if (stats.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else {
      copyFile(sourcePath, targetPath);
    }
  });
}

// Функция для создания директории, если она не существует
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Основная функция сборки
function build() {
  console.log('Начинается сборка SPT Fika Mod PMC/SCAV...');
  
  // Создаем директорию для сборки
  const distDir = path.join(__dirname, '..', 'dist');
  ensureDir(distDir);
  
  // Копируем основные файлы
  copyFile(path.join(__dirname, '..', 'package.json'), path.join(distDir, 'package.json'));
  copyFile(path.join(__dirname, '..', 'config', 'mod.config.json'), path.join(distDir, 'mod.config.json'));
  
  // Создаем директорию для исходных файлов в сборке
  const distSrcDir = path.join(distDir, 'src');
  ensureDir(distSrcDir);
  
  // Копируем исходные файлы
  copyFile(path.join(__dirname, '..', 'src', 'index.js'), path.join(distSrcDir, 'index.js'));
  
  // Копируем модули, если они существуют
  const modulesDir = path.join(__dirname, '..', 'src', 'modules');
  if (fs.existsSync(modulesDir)) {
    const distModulesDir = path.join(distSrcDir, 'modules');
    copyDir(modulesDir, distModulesDir);
  }
  
  console.log('Сборка завершена успешно!');
}

// Запуск сборки
if (require.main === module) {
  build();
}

module.exports = { build };