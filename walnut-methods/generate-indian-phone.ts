import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Generate Random Indian Phone Number
 * description: Generate a random Indian mobile phone number and store in $[indianPhone]
 * actionType: custom_generate_indian_phone
 * context: shared
 * needsLocator: false
 * category: Data Generation
 */
export async function generateIndianPhone(ctx: WalnutContext) {
  // Indian mobile numbers start with 6, 7, 8, or 9 followed by 9 digits
  const validPrefixes = [6, 7, 8, 9];
  const prefix = validPrefixes[Math.floor(Math.random() * validPrefixes.length)];
  const remaining = Math.floor(100000000 + Math.random() * 900000000); // 9 digits
  const phoneNumber = `${prefix}${remaining}`;

  ctx.log('Generated Indian phone number: ' + phoneNumber);
  ctx.setVariable(ctx.args[0], phoneNumber); // args[0] = "indianPhone" (from $[indianPhone])
}
