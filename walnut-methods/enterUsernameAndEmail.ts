import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Enter Username and Email
 * description: Enter ${username} in username field and ${email} in email field
 * actionType: custom_enter_username_and_email
 * context: web
 * needsLocator: false
 * category: Forms
 */
export async function enterUsernameAndEmail(ctx: WalnutContext) {
  // ctx.args[0] = resolved value of ${username}
  // ctx.args[1] = resolved value of ${email}
  await ctx.type('[data-testid="username"]', ctx.args[0]);
  await ctx.type('[data-testid="email"]', ctx.args[1]);
}
