// Test setup placeholder for Angular CLI
import 'zone.js/testing';

declare const require: any;

(window as any).ngJest = true;

// require all spec files
const context = (require as any).context('./', true, /\.spec\.ts$/);
context.keys().map(context);
