export const CATEGORY_GROUPS = [
    { id: 'electrical', label: 'Electrical & Appliances' },
    { id: 'plumbing', label: 'Plumbing & Water' },
    { id: 'carpentry', label: 'Carpentry' },
    { id: 'construction', label: 'Painting & Construction' },
    { id: 'cleaning', label: 'Cleaning & Outdoor' },
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'gadgets', label: 'Gadgets' },
    { id: 'personal', label: 'Personal & Moving' },
] as const

export type CategoryGroupId = (typeof CATEGORY_GROUPS)[number]['id']

interface CategoryDefinition {
    value: string
    label: string
    group: CategoryGroupId
    keywords: readonly string[]
}

export const SERVICE_CATEGORIES = [
    { value: 'electrician', label: 'Electrician', group: 'electrical', keywords: ['wiring', 'switch', 'fan', 'light', 'bijli', 'mcb'] },
    { value: 'ac_repair', label: 'AC Repair', group: 'electrical', keywords: ['ac', 'air conditioner', 'cooling', 'gas refill', 'split ac'] },
    { value: 'appliance_repair', label: 'Appliance Repair', group: 'electrical', keywords: ['washing machine', 'fridge', 'refrigerator', 'microwave', 'geyser'] },
    { value: 'tv_repair', label: 'TV Repair', group: 'electrical', keywords: ['tv', 'television', 'led', 'display'] },
    { value: 'inverter_battery', label: 'Inverter & Battery', group: 'electrical', keywords: ['inverter', 'battery', 'ups', 'power backup'] },
    { value: 'cctv_installation', label: 'CCTV Installation', group: 'electrical', keywords: ['cctv', 'camera', 'security camera', 'dvr'] },
    { value: 'wifi_networking', label: 'WiFi & Networking', group: 'electrical', keywords: ['wifi', 'router', 'internet', 'broadband', 'lan'] },
    { value: 'plumber', label: 'Plumber', group: 'plumbing', keywords: ['pipe', 'tap', 'leak', 'nal', 'drain', 'bathroom fitting'] },
    { value: 'water_purifier_repair', label: 'Water Purifier Repair', group: 'plumbing', keywords: ['ro', 'water purifier', 'filter', 'aquaguard'] },
    { value: 'water_tank_cleaning', label: 'Water Tank Cleaning', group: 'plumbing', keywords: ['tank', 'water tank', 'overhead tank', 'sump'] },
    { value: 'pump_motor_repair', label: 'Pump & Motor Repair', group: 'plumbing', keywords: ['pump', 'motor', 'borewell', 'submersible'] },
    { value: 'carpenter', label: 'Carpenter', group: 'carpentry', keywords: ['wood', 'furniture', 'almirah', 'badhai', 'door'] },
    { value: 'furniture_assembly', label: 'Furniture Assembly', group: 'carpentry', keywords: ['assemble', 'bed', 'wardrobe', 'ikea', 'table'] },
    { value: 'door_window_repair', label: 'Door & Window Repair', group: 'carpentry', keywords: ['door', 'window', 'lock repair', 'hinge', 'handle'] },
    { value: 'painter', label: 'Painter', group: 'construction', keywords: ['paint', 'rang', 'wall', 'colour', 'putty'] },
    { value: 'waterproofing', label: 'Waterproofing', group: 'construction', keywords: ['seepage', 'leakage', 'damp', 'roof leak', 'terrace'] },
    { value: 'false_ceiling', label: 'False Ceiling', group: 'construction', keywords: ['ceiling', 'pop', 'gypsum', 'partition'] },
    { value: 'tiling_flooring', label: 'Tiling & Flooring', group: 'construction', keywords: ['tiles', 'floor', 'marble', 'granite', 'flooring'] },
    { value: 'mason', label: 'Mason', group: 'construction', keywords: ['raj mistri', 'civil work', 'construction', 'brick', 'plaster'] },
    { value: 'welding_fabrication', label: 'Welding & Fabrication', group: 'construction', keywords: ['welder', 'grill', 'gate', 'iron', 'shed'] },
    { value: 'home_cleaning', label: 'Home Cleaning', group: 'cleaning', keywords: ['cleaning', 'deep clean', 'maid', 'bathroom cleaning', 'kitchen cleaning'] },
    { value: 'sofa_carpet_cleaning', label: 'Sofa & Carpet Cleaning', group: 'cleaning', keywords: ['sofa', 'carpet', 'mattress', 'upholstery'] },
    { value: 'pest_control', label: 'Pest Control', group: 'cleaning', keywords: ['cockroach', 'termite', 'ants', 'mosquito', 'bed bugs'] },
    { value: 'gardening', label: 'Gardening', group: 'cleaning', keywords: ['garden', 'plants', 'mali', 'lawn', 'tree'] },
    { value: 'mechanic', label: 'Mechanic', group: 'vehicles', keywords: ['car', 'auto', 'engine', 'garage', 'repair'] },
    { value: 'bike_repair', label: 'Bike Repair', group: 'vehicles', keywords: ['bike', 'scooter', 'motorcycle', 'two wheeler'] },
    { value: 'car_wash_detailing', label: 'Car Wash & Detailing', group: 'vehicles', keywords: ['car wash', 'polish', 'detailing', 'interior cleaning'] },
    { value: 'roadside_assistance', label: 'Roadside Assistance', group: 'vehicles', keywords: ['towing', 'breakdown', 'jump start', 'flat tyre', 'puncture'] },
    { value: 'mobile_repair', label: 'Mobile Repair', group: 'gadgets', keywords: ['phone', 'screen', 'battery', 'mobile', 'smartphone'] },
    { value: 'laptop_repair', label: 'Laptop Repair', group: 'gadgets', keywords: ['laptop', 'computer', 'pc', 'windows', 'keyboard'] },
    { value: 'locksmith', label: 'Locksmith', group: 'personal', keywords: ['lock', 'key', 'duplicate key', 'door opening'] },
    { value: 'packers_movers', label: 'Packers & Movers', group: 'personal', keywords: ['shifting', 'moving', 'relocation', 'transport', 'packing'] },
    { value: 'laundry_ironing', label: 'Laundry & Ironing', group: 'personal', keywords: ['laundry', 'iron', 'press', 'dhobi', 'dry clean'] },
    { value: 'home_cook', label: 'Home Cook', group: 'personal', keywords: ['cook', 'chef', 'khana', 'tiffin', 'maharaj'] },
    { value: 'beautician', label: 'Beautician', group: 'personal', keywords: ['salon', 'makeup', 'facial', 'parlour', 'haircut', 'waxing'] },
    { value: 'home_tutor', label: 'Home Tutor', group: 'personal', keywords: ['tuition', 'teacher', 'coaching', 'study', 'classes'] },
] as const satisfies readonly CategoryDefinition[]

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]['value']

export const getCategoryLabel = (value: string): string =>
    SERVICE_CATEGORIES.find((category) => category.value === value)?.label ?? value