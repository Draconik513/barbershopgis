import { supabase } from './supabase';

// Fungsi untuk memeriksa status barbershop berdasarkan jam operasional
export const checkBarbershopStatus = (operationalHours) => {
  if (!operationalHours) return 'Tutup';
  
  const now = new Date();
  const currentTime = now.getHours() * 100 + now.getMinutes();
  
  try {
    // Parse jam operasional (format: "08:00 - 21:00")
    const [openStr, closeStr] = operationalHours.split(' - ');
    const [openHour, openMinute] = openStr.split(':').map(Number);
    const [closeHour, closeMinute] = closeStr.split(':').map(Number);
    
    const openTime = openHour * 100 + openMinute;
    const closeTime = closeHour * 100 + closeMinute;
    
    // Jika tutup melewati tengah malam
    if (closeTime < openTime) {
      return currentTime >= openTime || currentTime <= closeTime ? 'Buka' : 'Tutup';
    }
    
    return currentTime >= openTime && currentTime <= closeTime ? 'Buka' : 'Tutup';
  } catch (error) {
    console.error('Error parsing operational hours:', operationalHours, error);
    return 'Tutup';
  }
};

// Fungsi untuk memperbarui status semua barbershop
export const updateAllBarbershopStatuses = async () => {
  try {
    const { data: barbershops, error } = await supabase
      .from('barbershops')
      .select('id, operational_hours');
    
    if (error) throw error;
    
    for (const shop of barbershops) {
      const newStatus = checkBarbershopStatus(shop.operational_hours);
      
      const { error: updateError } = await supabase
        .from('barbershops')
        .update({ status: newStatus })
        .eq('id', shop.id);
      
      if (updateError) throw updateError;
    }
    
    console.log('All barbershop statuses updated successfully');
  } catch (error) {
    console.error('Error updating barbershop statuses:', error.message);
  }
};

// Jalankan fungsi ini secara berkala (setiap menit)
setInterval(updateAllBarbershopStatuses, 60000);