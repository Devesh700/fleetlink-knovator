/**
 * Estimates ride duration based on pincode difference
 * This is a simplified calculation as per task requirements
 */
export function estimateRideDurationHours(fromPincode: string, toPincode: string): number {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);
  
  if (Number.isNaN(from) || Number.isNaN(to)) {
    throw new Error('Invalid pincodes provided');
  }
  
  // Task specification: Simple placeholder calculation
  const duration = Math.abs(to - from) % 24;
  
  // Ensure minimum duration of 1 hour
  return duration === 0 ? 1 : duration;
}

/**
 * Adds hours to a given date
 */
export function addHours(date: Date, hours: number): Date {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
}

/**
 * Checks if two time intervals overlap
 */
export function intervalsOverlap(
  start1: Date, 
  end1: Date, 
  start2: Date, 
  end2: Date
): boolean {
  return start1 < end2 && end1 > start2;
}
