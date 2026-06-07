// Extended Pincode Database for Indian Addresses
// This is a sample database. For production, use an API like:
// - India Post API
// - Google Maps API
// - Custom backend service

const indianPincodes = {
    // Jammu & Kashmir
    '190001': { city: 'Srinagar', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '190002': { city: 'Srinagar', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '190010': { city: 'Srinagar', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '191101': { city: 'Baramulla', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '191121': { city: 'Baramulla', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '192201': { city: 'Sopore', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '192206': { city: 'Sopore', state: 'Jammu & Kashmir', region: 'Kashmir' },
    '194101': { city: 'Kargil', state: 'Jammu & Kashmir', region: 'Ladakh' },
    '194102': { city: 'Kargil', state: 'Jammu & Kashmir', region: 'Ladakh' },
    '194402': { city: 'Leh', state: 'Ladakh', region: 'Ladakh' },
    '194404': { city: 'Leh', state: 'Ladakh', region: 'Ladakh' },
    '180001': { city: 'Shimla', state: 'Himachal Pradesh', region: 'Himachal' },
    '180002': { city: 'Shimla', state: 'Himachal Pradesh', region: 'Himachal' },
    '180012': { city: 'Chamba', state: 'Himachal Pradesh', region: 'Himachal' },
    '171001': { city: 'Mandi', state: 'Himachal Pradesh', region: 'Himachal' },
   
    
    // Delhi NCR
    '110001': { city: 'New Delhi', state: 'Delhi', region: 'Delhi' },
    '110002': { city: 'New Delhi', state: 'Delhi', region: 'Delhi' },
    '110003': { city: 'New Delhi', state: 'Delhi', region: 'Delhi' },
    '110010': { city: 'Delhi', state: 'Delhi', region: 'Delhi' },
    '110011': { city: 'Delhi', state: 'Delhi', region: 'Delhi' },
    '110025': { city: 'Delhi', state: 'Delhi', region: 'Delhi' },
    '201001': { city: 'Greater Noida', state: 'Uttar Pradesh', region: 'NCR' },
    '201003': { city: 'Greater Noida', state: 'Uttar Pradesh', region: 'NCR' },
    '201307': { city: 'Noida', state: 'Uttar Pradesh', region: 'NCR' },
    '201308': { city: 'Noida', state: 'Uttar Pradesh', region: 'NCR' },
    '121001': { city: 'Faridabad', state: 'Haryana', region: 'NCR' },
    '121002': { city: 'Faridabad', state: 'Haryana', region: 'NCR' },
    '122001': { city: 'Gurgaon', state: 'Haryana', region: 'NCR' },
    '122002': { city: 'Gurgaon', state: 'Haryana', region: 'NCR' },
    
    // Maharashtra
    '400001': { city: 'Mumbai', state: 'Maharashtra', region: 'Western' },
    '400002': { city: 'Mumbai', state: 'Maharashtra', region: 'Western' },
    '400010': { city: 'Mumbai', state: 'Maharashtra', region: 'Western' },
    '400013': { city: 'Mumbai', state: 'Maharashtra', region: 'Western' },
    '421201': { city: 'Pune', state: 'Maharashtra', region: 'Western' },
    '411001': { city: 'Pune', state: 'Maharashtra', region: 'Western' },
    '411002': { city: 'Pune', state: 'Maharashtra', region: 'Western' },
    '440001': { city: 'Nagpur', state: 'Maharashtra', region: 'Central' },
    '440002': { city: 'Nagpur', state: 'Maharashtra', region: 'Central' },
    '423001': { city: 'Nashik', state: 'Maharashtra', region: 'Western' },
    
    // Karnataka
    '560001': { city: 'Bangalore', state: 'Karnataka', region: 'Southern' },
    '560002': { city: 'Bangalore', state: 'Karnataka', region: 'Southern' },
    '560010': { city: 'Bangalore', state: 'Karnataka', region: 'Southern' },
    '560034': { city: 'Bangalore', state: 'Karnataka', region: 'Southern' },
    '570001': { city: 'Mysore', state: 'Karnataka', region: 'Southern' },
    '575001': { city: 'Mangalore', state: 'Karnataka', region: 'Southern' },
    
    // Tamil Nadu
    '600001': { city: 'Chennai', state: 'Tamil Nadu', region: 'Southern' },
    '600002': { city: 'Chennai', state: 'Tamil Nadu', region: 'Southern' },
    '600010': { city: 'Chennai', state: 'Tamil Nadu', region: 'Southern' },
    '623102': { city: 'Tiruppur', state: 'Tamil Nadu', region: 'Southern' },
    '641001': { city: 'Salem', state: 'Tamil Nadu', region: 'Southern' },
    '603103': { city: 'Kanchipuram', state: 'Tamil Nadu', region: 'Southern' },
    '629001': { city: 'Nagercoil', state: 'Tamil Nadu', region: 'Southern' },
    
    // Telangana
    '500001': { city: 'Hyderabad', state: 'Telangana', region: 'Southern' },
    '500002': { city: 'Hyderabad', state: 'Telangana', region: 'Southern' },
    '500010': { city: 'Hyderabad', state: 'Telangana', region: 'Southern' },
    '508001': { city: 'Hyderabad', state: 'Telangana', region: 'Southern' },
    
    // Andhra Pradesh
    '517001': { city: 'Tirupati', state: 'Andhra Pradesh', region: 'Southern' },
    '520010': { city: 'Vijayawada', state: 'Andhra Pradesh', region: 'Southern' },
    '530001': { city: 'Visakhapatnam', state: 'Andhra Pradesh', region: 'Southern' },
    
    // Kerala
    '682001': { city: 'Kochi', state: 'Kerala', region: 'Southern' },
    '682002': { city: 'Kochi', state: 'Kerala', region: 'Southern' },
    '695001': { city: 'Thiruvananthapuram', state: 'Kerala', region: 'Southern' },
    '670001': { city: 'Kannur', state: 'Kerala', region: 'Southern' },
    
    // West Bengal
    '700001': { city: 'Kolkata', state: 'West Bengal', region: 'Eastern' },
    '700002': { city: 'Kolkata', state: 'West Bengal', region: 'Eastern' },
    '700010': { city: 'Kolkata', state: 'West Bengal', region: 'Eastern' },
    '713304': { city: 'Birbhum', state: 'West Bengal', region: 'Eastern' },
    
    // Odisha
    '751001': { city: 'Bhubaneswar', state: 'Odisha', region: 'Eastern' },
    '755001': { city: 'Rourkela', state: 'Odisha', region: 'Eastern' },
    '756001': { city: 'Balasore', state: 'Odisha', region: 'Eastern' },
    
    // Assam
    '781001': { city: 'Guwahati', state: 'Assam', region: 'North-Eastern' },
    '788001': { city: 'Dibrugath', state: 'Assam', region: 'North-Eastern' },
    
    // Rajasthan
    '302001': { city: 'Jaipur', state: 'Rajasthan', region: 'Northern' },
    '302002': { city: 'Jaipur', state: 'Rajasthan', region: 'Northern' },
    '302010': { city: 'Jaipur', state: 'Rajasthan', region: 'Northern' },
    '345001': { city: 'Jodhpur', state: 'Rajasthan', region: 'Northern' },
    '313001': { city: 'Udaipur', state: 'Rajasthan', region: 'Northern' },
    '333001': { city: 'Jhunjhunu', state: 'Rajasthan', region: 'Northern' },
    
    // Gujarat
    '380001': { city: 'Ahmedabad', state: 'Gujarat', region: 'Northern' },
    '380002': { city: 'Ahmedabad', state: 'Gujarat', region: 'Northern' },
    '380013': { city: 'Ahmedabad', state: 'Gujarat', region: 'Northern' },
    '395001': { city: 'Surat', state: 'Gujarat', region: 'Northern' },
    '395002': { city: 'Surat', state: 'Gujarat', region: 'Northern' },
    '370001': { city: 'Rajkot', state: 'Gujarat', region: 'Northern' },
    '360001': { city: 'Bhavnagar', state: 'Gujarat', region: 'Northern' },
    '387001': { city: 'Khambhat', state: 'Gujarat', region: 'Northern' },
    
    // Uttar Pradesh
    '226001': { city: 'Lucknow', state: 'Uttar Pradesh', region: 'Northern' },
    '226002': { city: 'Lucknow', state: 'Uttar Pradesh', region: 'Northern' },
    '282001': { city: 'Mathura', state: 'Uttar Pradesh', region: 'Northern' },
    '283001': { city: 'Agra', state: 'Uttar Pradesh', region: 'Northern' },
    '208001': { city: 'Kanpur', state: 'Uttar Pradesh', region: 'Northern' },
    '221001': { city: 'Varanasi', state: 'Uttar Pradesh', region: 'Northern' },
    '271601': { city: 'Gorakhpur', state: 'Uttar Pradesh', region: 'Northern' },
    
    // Bihar
    '800001': { city: 'Patna', state: 'Bihar', region: 'Eastern' },
    '800002': { city: 'Patna', state: 'Bihar', region: 'Eastern' },
    '851101': { city: 'Muzaffarpur', state: 'Bihar', region: 'Eastern' },
    
    // Madhya Pradesh
    '452001': { city: 'Indore', state: 'Madhya Pradesh', region: 'Central' },
    '462001': { city: 'Bhopal', state: 'Madhya Pradesh', region: 'Central' },
    '474001': { city: 'Gwalior', state: 'Madhya Pradesh', region: 'Central' },
    
    // Punjab
    '160001': { city: 'Chandigarh', state: 'Chandigarh', region: 'Northern' },
    '160002': { city: 'Chandigarh', state: 'Chandigarh', region: 'Northern' },
    '141001': { city: 'Ludhiana', state: 'Punjab', region: 'Northern' },
    '160055': { city: 'Mohali', state: 'Punjab', region: 'Northern' },
    '143001': { city: 'Amritsar', state: 'Punjab', region: 'Northern' },
};

// Add more pincodes as needed for your delivery area