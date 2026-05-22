import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Generate Random Indian Name
 * description: Generate a random Indian full name and store in $[indianName]
 * actionType: custom_generate_indian_name
 * context: shared
 * needsLocator: false
 * category: Data Generation
 */
export async function generateIndianName(ctx: WalnutContext) {
  const firstNames = [
    'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun',
    'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan',
    'Rohan', 'Shivam', 'Karan', 'Rahul', 'Vikram',
    'Priya', 'Anjali', 'Divya', 'Sneha', 'Pooja',
    'Neha', 'Kavya', 'Riya', 'Ananya', 'Shreya',
    'Meera', 'Nisha', 'Deepa', 'Sunita', 'Lakshmi',
    'Amit', 'Suresh', 'Rajesh', 'Ramesh', 'Mahesh',
    'Ananya', 'Tanvi', 'Ishita', 'Aisha', 'Diya'
  ];

  const lastNames = [
    'Sharma', 'Verma', 'Patel', 'Singh', 'Kumar',
    'Gupta', 'Mehta', 'Joshi', 'Nair', 'Reddy',
    'Rao', 'Iyer', 'Pillai', 'Menon', 'Chatterjee',
    'Banerjee', 'Mukherjee', 'Das', 'Bose', 'Sen',
    'Agarwal', 'Khanna', 'Malhotra', 'Kapoor', 'Chauhan',
    'Tiwari', 'Pandey', 'Mishra', 'Dubey', 'Shukla',
    'Sinha', 'Yadav', 'Bhat', 'Kaur', 'Gill',
    'Bajaj', 'Choudhary', 'Saxena', 'Srivastava', 'Tripathi'
  ];

  const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
  const randomLast = lastNames[Math.floor(Math.random() * lastNames.length)];
  const fullName = `${randomFirst} ${randomLast}`;

  ctx.log('Generated Indian name: ' + fullName);
  ctx.setVariable(ctx.args[0], fullName); // args[0] = "indianName" (from $[indianName])
}
