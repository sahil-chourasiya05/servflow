export const SERVICE_CATEGORIES = [
    'electrician', 'ac_repair', 'appliance_repair', 'tv_repair', 'inverter_battery',
    'cctv_installation', 'wifi_networking',
    'plumber', 'water_purifier_repair', 'water_tank_cleaning', 'pump_motor_repair',
    'carpenter', 'furniture_assembly', 'door_window_repair',
    'painter', 'waterproofing', 'false_ceiling', 'tiling_flooring', 'mason', 'welding_fabrication',
    'home_cleaning', 'sofa_carpet_cleaning', 'pest_control', 'gardening',
    'mechanic', 'bike_repair', 'car_wash_detailing', 'roadside_assistance',
    'mobile_repair', 'laptop_repair',
    'locksmith', 'packers_movers', 'laundry_ironing', 'home_cook', 'beautician', 'home_tutor',
] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export const isServiceCategory = (value: unknown): value is ServiceCategory =>
    typeof value === 'string' &&
    (SERVICE_CATEGORIES as readonly string[]).includes(value)