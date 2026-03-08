import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

function removeComments(content) {
  let result = '';
  let inString = false;
  let stringChar = '';
  let inRegex = false;
  let i = 0;

  while (i < content.length) {
    const char = content[i];
    const nextChar = content[i + 1];

    if (!inString && !inRegex) {
      if ((char === '"' || char === "'" || char === '`') && (i === 0 || content[i - 1] !== '\\')) {
        inString = true;
        stringChar = char;
        result += char;
        i++;
        continue;
      }

      if (char === '/' && nextChar === '/') {
        while (i < content.length && content[i] !== '\n') {
          i++;
        }
        if (i < content.length) {
          result += '\n';
          i++;
        }
        continue;
      }

      if (char === '/' && nextChar === '*') {
        i += 2;
        while (i < content.length - 1) {
          if (content[i] === '*' && content[i + 1] === '/') {
            i += 2;
            break;
          }
          if (content[i] === '\n') {
            result += '\n';
          }
          i++;
        }
        continue;
      }
    } else if (inString) {
      result += char;
      if (char === stringChar && content[i - 1] !== '\\') {
        inString = false;
      }
      i++;
      continue;
    }

    result += char;
    i++;
  }

  return result
    .split('\n')
    .map(line => line.trimEnd())
    .join('\n')
    .replace(/\n\n\n+/g, '\n\n');
}

function processFiles() {
  const patterns = [
    'app/**/*.{ts,tsx}',
    'components/**/*.{ts,tsx}',
    'lib/**/*.{ts,tsx}',
    'hooks/**/*.{ts,tsx}',
    'styles/**/*.{ts,tsx}',
  ];

  let processedCount = 0;

  for (const pattern of patterns) {
    const files = globSync(path.join(rootDir, pattern), {
      ignore: [
        '**/node_modules/**',
        '**/.next/**',
      ]
    });

    for (const file of files) {
      try {
        let content = fs.readFileSync(file, 'utf-8');
        const cleaned = removeComments(content);
        
        if (cleaned !== content) {
          fs.writeFileSync(file, cleaned, 'utf-8');
          processedCount++;
          console.log(`✓ Cleaned: ${path.relative(rootDir, file)}`);
        }
      } catch (error) {
        console.error(`✗ Error processing ${file}:`, error.message);
      }
    }
  }

  console.log(`\nProcessed ${processedCount} files`);
}

processFiles();
