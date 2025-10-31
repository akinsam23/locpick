// Comprehensive list of all countries with their major cities and states/provinces

export interface Country {
  code: string;
  name: string;
  hasStates?: boolean;
}

export interface LocationData {
  [countryCode: string]: string[];
}

export const COUNTRIES: Country[] = [
  // A
  { code: "AF", name: "Afghanistan" },
  { code: "AL", name: "Albania" },
  { code: "DZ", name: "Algeria" },
  { code: "AD", name: "Andorra" },
  { code: "AO", name: "Angola" },
  { code: "AG", name: "Antigua and Barbuda" },
  { code: "AR", name: "Argentina" },
  { code: "AM", name: "Armenia" },
  { code: "AU", name: "Australia", hasStates: true },
  { code: "AT", name: "Austria" },
  { code: "AZ", name: "Azerbaijan" },
  
  // B
  { code: "BS", name: "Bahamas" },
  { code: "BH", name: "Bahrain" },
  { code: "BD", name: "Bangladesh" },
  { code: "BB", name: "Barbados" },
  { code: "BY", name: "Belarus" },
  { code: "BE", name: "Belgium" },
  { code: "BZ", name: "Belize" },
  { code: "BJ", name: "Benin" },
  { code: "BT", name: "Bhutan" },
  { code: "BO", name: "Bolivia" },
  { code: "BA", name: "Bosnia and Herzegovina" },
  { code: "BW", name: "Botswana" },
  { code: "BR", name: "Brazil", hasStates: true },
  { code: "BN", name: "Brunei" },
  { code: "BG", name: "Bulgaria" },
  { code: "BF", name: "Burkina Faso" },
  { code: "BI", name: "Burundi" },
  
  // C
  { code: "CV", name: "Cabo Verde" },
  { code: "KH", name: "Cambodia" },
  { code: "CM", name: "Cameroon" },
  { code: "CA", name: "Canada", hasStates: true },
  { code: "CF", name: "Central African Republic" },
  { code: "TD", name: "Chad" },
  { code: "CL", name: "Chile" },
  { code: "CN", name: "China", hasStates: true },
  { code: "CO", name: "Colombia" },
  { code: "KM", name: "Comoros" },
  { code: "CG", name: "Congo" },
  { code: "CD", name: "Congo (Democratic Republic)" },
  { code: "CR", name: "Costa Rica" },
  { code: "CI", name: "Côte d'Ivoire" },
  { code: "HR", name: "Croatia" },
  { code: "CU", name: "Cuba" },
  { code: "CY", name: "Cyprus" },
  { code: "CZ", name: "Czech Republic" },
  
  // D
  { code: "DK", name: "Denmark" },
  { code: "DJ", name: "Djibouti" },
  { code: "DM", name: "Dominica" },
  { code: "DO", name: "Dominican Republic" },
  
  // E
  { code: "EC", name: "Ecuador" },
  { code: "EG", name: "Egypt" },
  { code: "SV", name: "El Salvador" },
  { code: "GQ", name: "Equatorial Guinea" },
  { code: "ER", name: "Eritrea" },
  { code: "EE", name: "Estonia" },
  { code: "SZ", name: "Eswatini" },
  { code: "ET", name: "Ethiopia" },
  
  // F
  { code: "FJ", name: "Fiji" },
  { code: "FI", name: "Finland" },
  { code: "FR", name: "France" },
  
  // G
  { code: "GA", name: "Gabon" },
  { code: "GM", name: "Gambia" },
  { code: "GE", name: "Georgia" },
  { code: "DE", name: "Germany", hasStates: true },
  { code: "GH", name: "Ghana" },
  { code: "GR", name: "Greece" },
  { code: "GD", name: "Grenada" },
  { code: "GT", name: "Guatemala" },
  { code: "GN", name: "Guinea" },
  { code: "GW", name: "Guinea-Bissau" },
  { code: "GY", name: "Guyana" },
  
  // H
  { code: "HT", name: "Haiti" },
  { code: "HN", name: "Honduras" },
  { code: "HU", name: "Hungary" },
  
  // I
  { code: "IS", name: "Iceland" },
  { code: "IN", name: "India", hasStates: true },
  { code: "ID", name: "Indonesia" },
  { code: "IR", name: "Iran" },
  { code: "IQ", name: "Iraq" },
  { code: "IE", name: "Ireland" },
  { code: "IL", name: "Israel" },
  { code: "IT", name: "Italy" },
  
  // J
  { code: "JM", name: "Jamaica" },
  { code: "JP", name: "Japan" },
  { code: "JO", name: "Jordan" },
  
  // K
  { code: "KZ", name: "Kazakhstan" },
  { code: "KE", name: "Kenya" },
  { code: "KI", name: "Kiribati" },
  { code: "KP", name: "North Korea" },
  { code: "KR", name: "South Korea" },
  { code: "KW", name: "Kuwait" },
  { code: "KG", name: "Kyrgyzstan" },
  
  // L
  { code: "LA", name: "Laos" },
  { code: "LV", name: "Latvia" },
  { code: "LB", name: "Lebanon" },
  { code: "LS", name: "Lesotho" },
  { code: "LR", name: "Liberia" },
  { code: "LY", name: "Libya" },
  { code: "LI", name: "Liechtenstein" },
  { code: "LT", name: "Lithuania" },
  { code: "LU", name: "Luxembourg" },
  
  // M
  { code: "MG", name: "Madagascar" },
  { code: "MW", name: "Malawi" },
  { code: "MY", name: "Malaysia" },
  { code: "MV", name: "Maldives" },
  { code: "ML", name: "Mali" },
  { code: "MT", name: "Malta" },
  { code: "MH", name: "Marshall Islands" },
  { code: "MR", name: "Mauritania" },
  { code: "MU", name: "Mauritius" },
  { code: "MX", name: "Mexico", hasStates: true },
  { code: "FM", name: "Micronesia" },
  { code: "MD", name: "Moldova" },
  { code: "MC", name: "Monaco" },
  { code: "MN", name: "Mongolia" },
  { code: "ME", name: "Montenegro" },
  { code: "MA", name: "Morocco" },
  { code: "MZ", name: "Mozambique" },
  { code: "MM", name: "Myanmar" },
  
  // N
  { code: "NA", name: "Namibia" },
  { code: "NR", name: "Nauru" },
  { code: "NP", name: "Nepal" },
  { code: "NL", name: "Netherlands" },
  { code: "NZ", name: "New Zealand" },
  { code: "NI", name: "Nicaragua" },
  { code: "NE", name: "Niger" },
  { code: "NG", name: "Nigeria", hasStates: true },
  { code: "MK", name: "North Macedonia" },
  { code: "NO", name: "Norway" },
  
  // O
  { code: "OM", name: "Oman" },
  
  // P
  { code: "PK", name: "Pakistan" },
  { code: "PW", name: "Palau" },
  { code: "PS", name: "Palestine" },
  { code: "PA", name: "Panama" },
  { code: "PG", name: "Papua New Guinea" },
  { code: "PY", name: "Paraguay" },
  { code: "PE", name: "Peru" },
  { code: "PH", name: "Philippines" },
  { code: "PL", name: "Poland" },
  { code: "PT", name: "Portugal" },
  
  // Q
  { code: "QA", name: "Qatar" },
  
  // R
  { code: "RO", name: "Romania" },
  { code: "RU", name: "Russia", hasStates: true },
  { code: "RW", name: "Rwanda" },
  
  // S
  { code: "KN", name: "Saint Kitts and Nevis" },
  { code: "LC", name: "Saint Lucia" },
  { code: "VC", name: "Saint Vincent and the Grenadines" },
  { code: "WS", name: "Samoa" },
  { code: "SM", name: "San Marino" },
  { code: "ST", name: "Sao Tome and Principe" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "SN", name: "Senegal" },
  { code: "RS", name: "Serbia" },
  { code: "SC", name: "Seychelles" },
  { code: "SL", name: "Sierra Leone" },
  { code: "SG", name: "Singapore" },
  { code: "SK", name: "Slovakia" },
  { code: "SI", name: "Slovenia" },
  { code: "SB", name: "Solomon Islands" },
  { code: "SO", name: "Somalia" },
  { code: "ZA", name: "South Africa", hasStates: true },
  { code: "SS", name: "South Sudan" },
  { code: "ES", name: "Spain" },
  { code: "LK", name: "Sri Lanka" },
  { code: "SD", name: "Sudan" },
  { code: "SR", name: "Suriname" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },
  { code: "SY", name: "Syria" },
  
  // T
  { code: "TW", name: "Taiwan" },
  { code: "TJ", name: "Tajikistan" },
  { code: "TZ", name: "Tanzania" },
  { code: "TH", name: "Thailand" },
  { code: "TL", name: "Timor-Leste" },
  { code: "TG", name: "Togo" },
  { code: "TO", name: "Tonga" },
  { code: "TT", name: "Trinidad and Tobago" },
  { code: "TN", name: "Tunisia" },
  { code: "TR", name: "Turkey" },
  { code: "TM", name: "Turkmenistan" },
  { code: "TV", name: "Tuvalu" },
  
  // U
  { code: "UG", name: "Uganda" },
  { code: "UA", name: "Ukraine" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States", hasStates: true },
  { code: "UY", name: "Uruguay" },
  { code: "UZ", name: "Uzbekistan" },
  
  // V
  { code: "VU", name: "Vanuatu" },
  { code: "VA", name: "Vatican City" },
  { code: "VE", name: "Venezuela" },
  { code: "VN", name: "Vietnam" },
  
  // Y
  { code: "YE", name: "Yemen" },
  
  // Z
  { code: "ZM", name: "Zambia" },
  { code: "ZW", name: "Zimbabwe" },
];

export const LOCATIONS_BY_COUNTRY: LocationData = {
  // United States - Major cities with states
  US: [
    "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ",
    "Philadelphia, PA", "San Antonio, TX", "San Diego, CA", "Dallas, TX", "San Jose, CA",
    "Austin, TX", "Jacksonville, FL", "Fort Worth, TX", "Columbus, OH", "San Francisco, CA",
    "Charlotte, NC", "Indianapolis, IN", "Seattle, WA", "Denver, CO", "Washington, DC",
    "Boston, MA", "El Paso, TX", "Detroit, MI", "Nashville, TN", "Portland, OR",
    "Memphis, TN", "Oklahoma City, OK", "Las Vegas, NV", "Louisville, KY", "Baltimore, MD",
    "Milwaukee, WI", "Albuquerque, NM", "Tucson, AZ", "Fresno, CA", "Sacramento, CA",
    "Mesa, AZ", "Kansas City, MO", "Atlanta, GA", "Long Beach, CA", "Colorado Springs, CO",
    "Raleigh, NC", "Miami, FL", "Virginia Beach, VA", "Omaha, NE", "Oakland, CA",
    "Minneapolis, MN", "Tulsa, OK", "Tampa, FL", "Arlington, TX", "New Orleans, LA"
  ],

  // Canada - Major cities with provinces
  CA: [
    "Toronto, ON", "Montreal, QC", "Vancouver, BC", "Calgary, AB", "Edmonton, AB",
    "Ottawa, ON", "Winnipeg, MB", "Quebec City, QC", "Hamilton, ON", "Kitchener, ON",
    "London, ON", "Victoria, BC", "Halifax, NS", "Oshawa, ON", "Windsor, ON",
    "Saskatoon, SK", "Regina, SK", "St. John's, NL", "Barrie, ON", "Kelowna, BC",
    "Abbotsford, BC", "Sudbury, ON", "Kingston, ON", "Saguenay, QC", "Sherbrooke, QC",
    "Trois-Rivières, QC", "Moncton, NB", "Saint John, NB", "Thunder Bay, ON", "Kamloops, BC"
  ],

  // Australia - Major cities with states
  AU: [
    "Sydney, NSW", "Melbourne, VIC", "Brisbane, QLD", "Perth, WA", "Adelaide, SA",
    "Gold Coast, QLD", "Newcastle, NSW", "Canberra, ACT", "Sunshine Coast, QLD", "Wollongong, NSW",
    "Hobart, TAS", "Geelong, VIC", "Townsville, QLD", "Cairns, QLD", "Darwin, NT",
    "Toowoomba, QLD", "Ballarat, VIC", "Bendigo, VIC", "Albury, NSW", "Launceston, TAS",
    "Mackay, QLD", "Rockhampton, QLD", "Bunbury, WA", "Bundaberg, QLD", "Wagga Wagga, NSW"
  ],

  // United Kingdom - Major cities
  GB: [
    "London", "Birmingham", "Manchester", "Glasgow", "Liverpool", "Edinburgh",
    "Leeds", "Bristol", "Sheffield", "Newcastle", "Belfast", "Cardiff",
    "Nottingham", "Leicester", "Coventry", "Bradford", "Southampton", "Hull",
    "Plymouth", "Stoke-on-Trent", "Wolverhampton", "Derby", "Swansea", "Aberdeen",
    "Portsmouth", "York", "Oxford", "Cambridge", "Brighton", "Norwich"
  ],

  // Germany - Major cities with states
  DE: [
    "Berlin", "Hamburg", "Munich, Bavaria", "Cologne, North Rhine-Westphalia", "Frankfurt, Hesse",
    "Stuttgart, Baden-Württemberg", "Düsseldorf, North Rhine-Westphalia", "Dortmund, North Rhine-Westphalia",
    "Essen, North Rhine-Westphalia", "Leipzig, Saxony", "Bremen", "Dresden, Saxony",
    "Hanover, Lower Saxony", "Nuremberg, Bavaria", "Duisburg, North Rhine-Westphalia",
    "Bochum, North Rhine-Westphalia", "Wuppertal, North Rhine-Westphalia", "Bielefeld, North Rhine-Westphalia",
    "Bonn, North Rhine-Westphalia", "Münster, North Rhine-Westphalia", "Karlsruhe, Baden-Württemberg",
    "Mannheim, Baden-Württemberg", "Augsburg, Bavaria", "Wiesbaden, Hesse", "Mönchengladbach, North Rhine-Westphalia"
  ],

  // France - Major cities
  FR: [
    "Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes",
    "Strasbourg", "Montpellier", "Bordeaux", "Lille", "Rennes", "Reims",
    "Saint-Étienne", "Le Havre", "Toulon", "Grenoble", "Dijon", "Angers",
    "Nîmes", "Villeurbanne", "Saint-Denis", "Clermont-Ferrand", "Aix-en-Provence", "Le Mans"
  ],

  // India - Major cities with states
  IN: [
    "Mumbai, Maharashtra", "Delhi", "Bangalore, Karnataka", "Hyderabad, Telangana", "Chennai, Tamil Nadu",
    "Kolkata, West Bengal", "Pune, Maharashtra", "Ahmedabad, Gujarat", "Surat, Gujarat", "Jaipur, Rajasthan",
    "Lucknow, Uttar Pradesh", "Kanpur, Uttar Pradesh", "Nagpur, Maharashtra", "Indore, Madhya Pradesh",
    "Thane, Maharashtra", "Bhopal, Madhya Pradesh", "Visakhapatnam, Andhra Pradesh", "Pimpri-Chinchwad, Maharashtra",
    "Patna, Bihar", "Vadodara, Gujarat", "Ghaziabad, Uttar Pradesh", "Ludhiana, Punjab", "Agra, Uttar Pradesh",
    "Nashik, Maharashtra", "Faridabad, Haryana", "Meerut, Uttar Pradesh", "Rajkot, Gujarat", "Varanasi, Uttar Pradesh",
    "Srinagar, Jammu and Kashmir", "Amritsar, Punjab", "Chandigarh", "Coimbatore, Tamil Nadu"
  ],

  // China - Major cities with provinces
  CN: [
    "Beijing", "Shanghai", "Guangzhou, Guangdong", "Shenzhen, Guangdong", "Chengdu, Sichuan",
    "Tianjin", "Wuhan, Hubei", "Dongguan, Guangdong", "Chongqing", "Xi'an, Shaanxi",
    "Hangzhou, Zhejiang", "Foshan, Guangdong", "Nanjing, Jiangsu", "Shenyang, Liaoning", "Harbin, Heilongjiang",
    "Suzhou, Jiangsu", "Qingdao, Shandong", "Dalian, Liaoning", "Zhengzhou, Henan", "Shantou, Guangdong",
    "Jinan, Shandong", "Changchun, Jilin", "Kunming, Yunnan", "Changsha, Hunan", "Taiyuan, Shanxi"
  ],

  // Brazil - Major cities with states
  BR: [
    "São Paulo, SP", "Rio de Janeiro, RJ", "Brasília, DF", "Salvador, BA", "Fortaleza, CE",
    "Belo Horizonte, MG", "Manaus, AM", "Curitiba, PR", "Recife, PE", "Goiânia, GO",
    "Porto Alegre, RS", "Belém, PA", "Guarulhos, SP", "Campinas, SP", "São Luís, MA",
    "São Gonçalo, RJ", "Maceió, AL", "Duque de Caxias, RJ", "Natal, RN", "Teresina, PI"
  ],

  // Mexico - Major cities with states
  MX: [
    "Mexico City, CDMX", "Guadalajara, Jalisco", "Monterrey, Nuevo León", "Puebla, Puebla", "Tijuana, Baja California",
    "León, Guanajuato", "Juárez, Chihuahua", "Zapopan, Jalisco", "Mérida, Yucatán", "Nezahualcóyotl, Estado de México",
    "Chihuahua, Chihuahua", "Naucalpan, Estado de México", "Cancún, Quintana Roo", "Querétaro, Querétaro",
    "Toluca, Estado de México", "Aguascalientes, Aguascalientes", "San Luis Potosí, San Luis Potosí",
    "Hermosillo, Sonora", "Saltillo, Coahuila", "Culiacán, Sinaloa"
  ],

  // Nigeria - Major cities with states
  NG: [
    "Lagos, Lagos", "Kano, Kano", "Ibadan, Oyo", "Abuja, FCT", "Port Harcourt, Rivers",
    "Benin City, Edo", "Kaduna, Kaduna", "Maiduguri, Borno", "Zaria, Kaduna", "Aba, Abia",
    "Jos, Plateau", "Ilorin, Kwara", "Oyo, Oyo", "Enugu, Enugu", "Abeokuta, Ogun",
    "Sokoto, Sokoto", "Onitsha, Anambra", "Warri, Delta", "Ebute Ikorodu, Lagos", "Calabar, Cross River"
  ],

  // South Africa - Major cities with provinces
  ZA: [
    "Johannesburg, Gauteng", "Cape Town, Western Cape", "Durban, KwaZulu-Natal", "Pretoria, Gauteng",
    "Port Elizabeth, Eastern Cape", "Bloemfontein, Free State", "East London, Eastern Cape",
    "Nelspruit, Mpumalanga", "Polokwane, Limpopo", "Kimberley, Northern Cape",
    "Pietermaritzburg, KwaZulu-Natal", "Rustenburg, North West", "Vereeniging, Gauteng",
    "George, Western Cape", "Witbank, Mpumalanga"
  ],

  // Russia - Major cities
  RU: [
    "Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan",
    "Nizhny Novgorod", "Chelyabinsk", "Samara", "Omsk", "Rostov-on-Don",
    "Ufa", "Krasnoyarsk", "Voronezh", "Perm", "Volgograd",
    "Krasnodar", "Saratov", "Tyumen", "Tolyatti", "Izhevsk"
  ],

  // Japan - Major cities
  JP: [
    "Tokyo", "Yokohama", "Osaka", "Nagoya", "Sapporo", "Fukuoka",
    "Kobe", "Kyoto", "Kawasaki", "Saitama", "Hiroshima", "Sendai",
    "Kitakyushu", "Chiba", "Sakai", "Niigata", "Hamamatsu", "Kumamoto",
    "Sagamihara", "Shizuoka", "Okayama", "Kagoshima"
  ],

  // Argentina - Major cities
  AR: [
    "Buenos Aires", "Córdoba", "Rosario", "Mendoza", "La Plata",
    "San Miguel de Tucumán", "Mar del Plata", "Salta", "Santa Fe", "San Juan",
    "Resistencia", "Corrientes", "Posadas", "Bahía Blanca", "Paraná"
  ],

  // Italy - Major cities
  IT: [
    "Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa",
    "Bologna", "Florence", "Bari", "Catania", "Venice", "Verona",
    "Messina", "Padua", "Trieste", "Taranto", "Brescia", "Reggio Calabria"
  ],

  // Spain - Major cities
  ES: [
    "Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga",
    "Murcia", "Palma", "Las Palmas", "Bilbao", "Alicante", "Córdoba",
    "Valladolid", "Vigo", "Gijón", "Granada", "Oviedo", "Vitoria-Gasteiz"
  ],

  // South Korea - Major cities
  KR: [
    "Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Gwangju",
    "Suwon", "Ulsan", "Changwon", "Goyang", "Yongin", "Seongnam",
    "Cheongju", "Bucheon", "Ansan", "Jeonju", "Pohang", "Gimhae"
  ],

  // Rest of the world - Major cities (simplified for countries without states)
  AF: ["Kabul", "Kandahar", "Herat", "Mazar-i-Sharif", "Jalalabad"],
  AL: ["Tirana", "Durrës", "Vlorë", "Elbasan", "Shkodër"],
  DZ: ["Algiers", "Oran", "Constantine", "Annaba", "Blida"],
  AD: ["Andorra la Vella", "Escaldes-Engordany", "Encamp", "La Massana"],
  AO: ["Luanda", "Huambo", "Lobito", "Benguela", "Lubango"],
  AG: ["Saint John's", "All Saints", "Liberta", "Potter's Village"],
  AM: ["Yerevan", "Gyumri", "Vanadzor", "Vagharshapat", "Hrazdan"],
  AT: ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck"],
  AZ: ["Baku", "Ganja", "Sumqayit", "Mingachevir", "Lankaran"],
  BS: ["Nassau", "Freeport", "West End", "Coopers Town", "Marsh Harbour"],
  BH: ["Manama", "Riffa", "Muharraq", "Hamad Town", "A'ali"],
  BD: ["Dhaka", "Chittagong", "Khulna", "Rajshahi", "Sylhet", "Barisal"],
  BB: ["Bridgetown", "Speightstown", "Oistins", "Bathsheba", "Holetown"],
  BY: ["Minsk", "Gomel", "Mogilev", "Vitebsk", "Grodno", "Brest"],
  BE: ["Brussels", "Antwerp", "Ghent", "Charleroi", "Liège", "Bruges"],
  BZ: ["Belize City", "San Ignacio", "Orange Walk", "Belmopan", "Dangriga"],
  BJ: ["Cotonou", "Porto-Novo", "Parakou", "Djougou", "Bohicon"],
  BT: ["Thimphu", "Phuntsholing", "Punakha", "Paro", "Gelephu"],
  BO: ["La Paz", "Santa Cruz", "Cochabamba", "Sucre", "Oruro", "Potosí"],
  BA: ["Sarajevo", "Banja Luka", "Tuzla", "Zenica", "Mostar"],
  BW: ["Gaborone", "Francistown", "Molepolole", "Maun", "Serowe"],
  BN: ["Bandar Seri Begawan", "Kuala Belait", "Seria", "Tutong"],
  BG: ["Sofia", "Plovdiv", "Varna", "Burgas", "Ruse", "Stara Zagora"],
  BF: ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Ouahigouya", "Banfora"],
  BI: ["Gitega", "Bujumbura", "Muyinga", "Ngozi", "Ruyigi"],
  CV: ["Praia", "Mindelo", "Santa Maria", "Assomada", "Pedra Badejo"],
  KH: ["Phnom Penh", "Siem Reap", "Battambang", "Sihanoukville", "Kampong Cham"],
  CM: ["Yaoundé", "Douala", "Bamenda", "Garoua", "Maroua", "Bafoussam"],
  CF: ["Bangui", "Bimbo", "Berbérati", "Carnot", "Bambari"],
  TD: ["N'Djamena", "Moundou", "Sarh", "Abéché", "Kélo"],
  CL: ["Santiago", "Valparaíso", "Concepción", "La Serena", "Antofagasta", "Temuco"],
  CO: ["Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena", "Cúcuta"],
  KM: ["Moroni", "Mutsamudu", "Fomboni", "Domoni", "Tsimbeo"],
  CG: ["Brazzaville", "Pointe-Noire", "Dolisie", "Nkayi", "Owando"],
  CD: ["Kinshasa", "Lubumbashi", "Mbuji-Mayi", "Kananga", "Kisangani", "Goma"],
  CR: ["San José", "Limón", "Alajuela", "Heredia", "Cartago", "Puntarenas"],
  CI: ["Abidjan", "Yamoussoukro", "Bouaké", "Daloa", "San-Pédro"],
  HR: ["Zagreb", "Split", "Rijeka", "Osijek", "Zadar", "Pula"],
  CU: ["Havana", "Santiago de Cuba", "Camagüey", "Holguín", "Santa Clara"],
  CY: ["Nicosia", "Limassol", "Larnaca", "Paphos", "Famagusta"],
  CZ: ["Prague", "Brno", "Ostrava", "Plzeň", "Liberec", "Olomouc"],
  DK: ["Copenhagen", "Aarhus", "Odense", "Aalborg", "Esbjerg", "Randers"],
  DJ: ["Djibouti City", "Ali Sabieh", "Tadjoura", "Obock", "Dikhil"],
  DM: ["Roseau", "Portsmouth", "Marigot", "Berekua", "Saint Joseph"],
  DO: ["Santo Domingo", "Santiago", "La Romana", "San Pedro de Macorís", "San Cristóbal"],
  EC: ["Quito", "Guayaquil", "Cuenca", "Santo Domingo", "Machala", "Manta"],
  EG: ["Cairo", "Alexandria", "Giza", "Shubra El Kheima", "Port Said", "Suez"],
  SV: ["San Salvador", "Santa Ana", "San Miguel", "Soyapango", "Santa Tecla"],
  GQ: ["Malabo", "Bata", "Ebebiyin", "Aconibe", "Añisoc"],
  ER: ["Asmara", "Keren", "Massawa", "Assab", "Mendefera"],
  EE: ["Tallinn", "Tartu", "Narva", "Pärnu", "Kohtla-Järve"],
  SZ: ["Mbabane", "Manzini", "Lobamba", "Malkerns", "Nhlangano"],
  ET: ["Addis Ababa", "Dire Dawa", "Mekelle", "Gondar", "Bahir Dar", "Hawassa"],
  FJ: ["Suva", "Lautoka", "Nadi", "Labasa", "Ba"],
  FI: ["Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu", "Turku"],
  GA: ["Libreville", "Port-Gentil", "Franceville", "Oyem", "Moanda"],
  GM: ["Banjul", "Serekunda", "Brikama", "Bakau", "Farafenni"],
  GE: ["Tbilisi", "Batumi", "Kutaisi", "Rustavi", "Gori", "Zugdidi"],
  GH: ["Accra", "Kumasi", "Tamale", "Sekondi-Takoradi", "Sunyani", "Cape Coast"],
  GR: ["Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa", "Volos"],
  GD: ["St. George's", "Gouyave", "Grenville", "Victoria", "Sauteurs"],
  GT: ["Guatemala City", "Mixco", "Villa Nueva", "Quetzaltenango", "Escuintla"],
  GN: ["Conakry", "Nzérékoré", "Kankan", "Kindia", "Labé"],
  GW: ["Bissau", "Bafatá", "Gabú", "Bissorã", "Bolama"],
  GY: ["Georgetown", "Linden", "New Amsterdam", "Anna Regina", "Bartica"],
  HT: ["Port-au-Prince", "Cap-Haïtien", "Gonaïves", "Les Cayes", "Port-de-Paix"],
  HN: ["Tegucigalpa", "San Pedro Sula", "Choloma", "La Ceiba", "El Progreso"],
  HU: ["Budapest", "Debrecen", "Szeged", "Miskolc", "Pécs", "Győr"],
  IS: ["Reykjavík", "Kópavogur", "Hafnarfjörður", "Akureyri", "Reykjanesbær"],
  ID: ["Jakarta", "Surabaya", "Bandung", "Bekasi", "Medan", "Tangerang"],
  IR: ["Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz"],
  IQ: ["Baghdad", "Basra", "Mosul", "Erbil", "Sulaymaniyah", "Najaf"],
  IE: ["Dublin", "Cork", "Limerick", "Galway", "Waterford", "Drogheda"],
  IL: ["Jerusalem", "Tel Aviv", "Haifa", "Rishon LeZion", "Petah Tikva", "Ashdod"],
  JM: ["Kingston", "Spanish Town", "Portmore", "Montego Bay", "May Pen"],
  JO: ["Amman", "Zarqa", "Irbid", "Russeifa", "Wadi as-Ser", "Aqaba"],
  KZ: ["Almaty", "Nur-Sultan", "Shymkent", "Karaganda", "Aktobe", "Taraz"],
  KE: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika"],
  KI: ["South Tarawa", "Betio", "Bikenibeu", "Teaoraereke"],
  KP: ["Pyongyang", "Hamhung", "Chongjin", "Nampo", "Wonsan"],
  KW: ["Kuwait City", "Al Ahmadi", "Hawalli", "As Salimiyah", "Sabah Al Salem"],
  KG: ["Bishkek", "Osh", "Jalal-Abad", "Karakol", "Tokmok"],
  LA: ["Vientiane", "Pakse", "Savannakhet", "Luang Prabang", "Thakhek"],
  LV: ["Riga", "Daugavpils", "Liepāja", "Jelgava", "Jūrmala"],
  LB: ["Beirut", "Tripoli", "Sidon", "Tyre", "Nabatieh", "Jounieh"],
  LS: ["Maseru", "Teyateyaneng", "Mafeteng", "Hlotse", "Mohale's Hoek"],
  LR: ["Monrovia", "Gbarnga", "Kakata", "Bensonville", "Harper"],
  LY: ["Tripoli", "Benghazi", "Misrata", "Bayda", "Zawiya"],
  LI: ["Vaduz", "Schaan", "Balzers", "Triesen", "Eschen"],
  LT: ["Vilnius", "Kaunas", "Klaipėda", "Šiauliai", "Panevėžys"],
  LU: ["Luxembourg City", "Esch-sur-Alzette", "Dudelange", "Differdange"],
  MG: ["Antananarivo", "Toamasina", "Antsirabe", "Fianarantsoa", "Mahajanga"],
  MW: ["Lilongwe", "Blantyre", "Mzuzu", "Zomba", "Kasungu"],
  MY: ["Kuala Lumpur", "George Town", "Ipoh", "Shah Alam", "Petaling Jaya", "Johor Bahru"],
  MV: ["Malé", "Addu City", "Fuvahmulah", "Kulhudhuffushi", "Thinadhoo"],
  ML: ["Bamako", "Sikasso", "Mopti", "Koutiala", "Kayes", "Ségou"],
  MT: ["Valletta", "Birkirkara", "Mosta", "Qormi", "Żabbar"],
  MH: ["Majuro", "Ebeye", "Arno", "Jabor", "Wotje"],
  MR: ["Nouakchott", "Nouadhibou", "Néma", "Kaédi", "Rosso"],
  MU: ["Port Louis", "Beau Bassin-Rose Hill", "Vacoas-Phoenix", "Curepipe", "Quatre Bornes"],
  FM: ["Palikir", "Weno", "Kolonia", "Tofol", "Colonia"],
  MD: ["Chișinău", "Tiraspol", "Bălți", "Bender", "Rîbnița"],
  MC: ["Monaco", "Monte Carlo", "La Condamine", "Fontvieille"],
  MN: ["Ulaanbaatar", "Erdenet", "Darkhan", "Choibalsan", "Mörön"],
  ME: ["Podgorica", "Nikšić", "Pljevlja", "Bijelo Polje", "Cetinje"],
  MA: ["Casablanca", "Rabat", "Fez", "Marrakech", "Tangier", "Agadir"],
  MZ: ["Maputo", "Matola", "Nampula", "Beira", "Chimoio", "Tete"],
  MM: ["Yangon", "Mandalay", "Naypyidaw", "Mawlamyine", "Bago", "Pathein"],
  NA: ["Windhoek", "Rundu", "Walvis Bay", "Swakopmund", "Oshakati"],
  NR: ["Yaren", "Denigomodu", "Aiwo", "Anabar", "Meneng"],
  NP: ["Kathmandu", "Pokhara", "Lalitpur", "Bharatpur", "Biratnagar", "Birgunj"],
  NL: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven", "Groningen"],
  NZ: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga", "Dunedin"],
  NI: ["Managua", "León", "Masaya", "Matagalpa", "Chinandega", "Granada"],
  NE: ["Niamey", "Zinder", "Maradi", "Agadez", "Tahoua", "Dosso"],
  MK: ["Skopje", "Bitola", "Kumanovo", "Prilep", "Tetovo", "Veles"],
  NO: ["Oslo", "Bergen", "Stavanger", "Trondheim", "Drammen", "Fredrikstad"],
  OM: ["Muscat", "Salalah", "Sohar", "Nizwa", "Sur", "Ibri"],
  PK: ["Karachi", "Lahore", "Faisalabad", "Rawalpindi", "Multan", "Gujranwala"],
  PW: ["Ngerulmud", "Koror", "Melekeok", "Airai"],
  PS: ["Gaza City", "Hebron", "Nablus", "Ramallah", "Khan Yunis", "Jenin"],
  PA: ["Panama City", "San Miguelito", "Tocumen", "David", "Colón"],
  PG: ["Port Moresby", "Lae", "Arawa", "Mount Hagen", "Madang", "Wewak"],
  PY: ["Asunción", "Ciudad del Este", "San Lorenzo", "Luque", "Capiatá"],
  PE: ["Lima", "Arequipa", "Trujillo", "Chiclayo", "Piura", "Cusco"],
  PH: ["Manila", "Quezon City", "Davao City", "Caloocan", "Cebu City", "Zamboanga City"],
  PL: ["Warsaw", "Kraków", "Łódź", "Wrocław", "Poznań", "Gdańsk"],
  PT: ["Lisbon", "Porto", "Amadora", "Braga", "Setúbal", "Coimbra"],
  QA: ["Doha", "Al Rayyan", "Umm Salal", "Al Wakrah", "Al Khor"],
  RO: ["Bucharest", "Cluj-Napoca", "Timișoara", "Iași", "Constanța", "Craiova"],
  RW: ["Kigali", "Butare", "Gitarama", "Ruhengeri", "Gisenyi"],
  KN: ["Basseterre", "Charlestown", "Dieppe Bay Town", "Monkey Hill"],
  LC: ["Castries", "Vieux Fort", "Micoud", "Soufrière", "Dennery"],
  VC: ["Kingstown", "Georgetown", "Byera Village", "Biabou", "Chateaubelair"],
  WS: ["Apia", "Asau", "Mulifanua", "Safotu", "Leulumoega"],
  SM: ["San Marino", "Serravalle", "Borgo Maggiore", "Domagnano"],
  ST: ["São Tomé", "Trindade", "Neves", "Santana", "São João dos Angolares"],
  SA: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar"],
  SN: ["Dakar", "Touba", "Thiès", "Kaolack", "Saint-Louis", "Ziguinchor"],
  RS: ["Belgrade", "Novi Sad", "Niš", "Kragujevac", "Subotica", "Leskovac"],
  SC: ["Victoria", "Anse Boileau", "Beau Vallon", "Cascade", "Bel Ombre"],
  SL: ["Freetown", "Bo", "Kenema", "Koidu", "Makeni"],
  SG: ["Central Singapore", "Woodlands", "Tampines", "Jurong West", "Bedok"],
  SK: ["Bratislava", "Košice", "Prešov", "Žilina", "Nitra", "Banská Bystrica"],
  SI: ["Ljubljana", "Maribor", "Celje", "Kranj", "Velenje", "Koper"],
  SB: ["Honiara", "Gizo", "Auki", "Buala", "Kirakira"],
  SO: ["Mogadishu", "Hargeisa", "Berbera", "Kismayo", "Marka"],
  SS: ["Juba", "Malakal", "Wau", "Yei", "Bentiu"],
  LK: ["Colombo", "Dehiwala-Mount Lavinia", "Moratuwa", "Jaffna", "Negombo", "Kandy"],
  SD: ["Khartoum", "Omdurman", "Khartoum North", "Nyala", "Port Sudan", "Kassala"],
  SR: ["Paramaribo", "Lelydorp", "Nieuw Nickerie", "Moengo", "Nieuw Amsterdam"],
  SE: ["Stockholm", "Gothenburg", "Malmö", "Uppsala", "Västerås", "Örebro"],
  CH: ["Zürich", "Geneva", "Basel", "Lausanne", "Bern", "Winterthur"],
  SY: ["Damascus", "Aleppo", "Homs", "Latakia", "Hama", "Deir ez-Zor"],
  TW: ["Taipei", "Kaohsiung", "Taichung", "Tainan", "Hsinchu", "Keelung"],
  TJ: ["Dushanbe", "Khujand", "Kŭlob", "Bokhtar", "Istaravshan"],
  TZ: ["Dar es Salaam", "Mwanza", "Arusha", "Dodoma", "Mbeya", "Morogoro"],
  TH: ["Bangkok", "Samut Prakan", "Nonthaburi", "Chiang Mai", "Hat Yai", "Phuket"],
  TL: ["Dili", "Dare", "Baucau", "Maliana", "Suai"],
  TG: ["Lomé", "Sokodé", "Kara", "Atakpamé", "Kpalimé"],
  TO: ["Nuku'alofa", "Neiafu", "Haveluloto", "Vaini", "Pangai"],
  TT: ["Port of Spain", "San Fernando", "Chaguanas", "Arima", "Point Fortin"],
  TN: ["Tunis", "Sfax", "Sousse", "Kairouan", "Bizerte", "Gabès"],
  TR: ["Istanbul", "Ankara", "Izmir", "Bursa", "Adana", "Gaziantep"],
  TM: ["Ashgabat", "Türkmenabat", "Daşoguz", "Mary", "Balkanabat"],
  TV: ["Funafuti", "Asau", "Savave", "Tanrake", "Toga"],
  UG: ["Kampala", "Gulu", "Lira", "Mbarara", "Jinja", "Mbale"],
  UA: ["Kyiv", "Kharkiv", "Odesa", "Dnipro", "Donetsk", "Lviv"],
  AE: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah"],
  UY: ["Montevideo", "Salto", "Paysandú", "Las Piedras", "Rivera", "Maldonado"],
  UZ: ["Tashkent", "Samarkand", "Namangan", "Andijan", "Bukhara", "Nukus"],
  VU: ["Port Vila", "Luganville", "Norsup", "Isangel", "Sola"],
  VA: ["Vatican City"],
  VE: ["Caracas", "Maracaibo", "Valencia", "Barquisimeto", "Maracay", "Ciudad Guayana"],
  VN: ["Ho Chi Minh City", "Hanoi", "Haiphong", "Da Nang", "Bien Hoa", "Hue"],
  YE: ["Sana'a", "Aden", "Taiz", "Al Hudaydah", "Ibb", "Dhamar"],
  ZM: ["Lusaka", "Kitwe", "Ndola", "Kabwe", "Chingola", "Mufulira"],
  ZW: ["Harare", "Bulawayo", "Chitungwiza", "Mutare", "Gweru", "Epworth"],
};
