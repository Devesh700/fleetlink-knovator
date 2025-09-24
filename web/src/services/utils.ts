export const getOrCreateCustomerId = () => {
    debugger;
  const key = 'fleetlink.customerId';
  let id = localStorage.getItem(key);
  if (!id) {
    id = `customer-${Date.now()}`;
    localStorage.setItem(key, id);
  }
  return id;
};