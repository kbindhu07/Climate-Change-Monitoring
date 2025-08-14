
import React, { useState } from 'react';
import Layout from '@/pages/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Droplets, Wind, Factory, TreePine, AlertTriangle, Thermometer, Sun } from 'lucide-react';

// Mock data for demonstration purposes with Indian states
const stateRecommendations = {
  
  AndhraPradesh: {
    issues: [
      { id: 1, title: 'Cyclones and Coastal Erosion', severity: 'high', icon: 'Wind' },
      { id: 2, title: 'Water Scarcity', severity: 'medium', icon: 'Droplets' },
      { id: 3, title: 'Loss of Mangroves', severity: 'medium', icon: 'TreePine' },
    ],
    personal: [
      { id: 1, title: 'Strengthen Homes', description: 'Upgrade homes with cyclone-resistant designs especially in coastal districts.' },
      { id: 2, title: 'Save Water at Home', description: 'Use drip irrigation and efficient water-saving fixtures to manage freshwater scarcity.' },
      { id: 3, title: 'Participate in Mangrove Planting', description: 'Volunteer for local mangrove restoration projects to protect coastlines.' },
      { id: 4, title: 'Solar Energy Adoption', description: 'Install rooftop solar panels to reduce dependence on traditional power sources.' },
    ],
    community: [
      { id: 1, title: 'Cyclone Shelters', description: 'Work with communities to maintain and improve cyclone shelters for disaster readiness.' },
      { id: 2, title: 'Community Water Management', description: 'Develop village-level rainwater harvesting and small pond revival projects.' },
      { id: 3, title: 'Mangrove Conservation Groups', description: 'Create local groups to monitor and protect mangrove ecosystems.' },
    ],
    policy: [
      { id: 1, title: 'Integrated Coastal Zone Management', description: 'Implement stricter development guidelines along vulnerable coasts.' },
      { id: 2, title: 'Water Conservation Policies', description: 'Expand rainwater harvesting mandates and groundwater regulation.' },
      { id: 3, title: 'Renewable Energy Expansion', description: 'Support government incentives for solar and wind energy projects.' },
    ]
  },
  Arunachal_Pradesh: {
    issues: [
      { id: 1, title: 'Glacial Retreat', severity: 'high', icon: 'Droplets' },
      { id: 2, title: 'Deforestation', severity: 'medium', icon: 'TreePine' },
      { id: 3, title: 'Landslides', severity: 'high', icon: 'AlertTriangle' },
    ],
    personal: [
      { id: 1, title: 'Promote Eco-tourism', description: 'Support sustainable tourism practices that protect the natural environment.' },
      { id: 2, title: 'Plant Native Trees', description: 'Participate in afforestation drives using native Himalayan species.' },
      { id: 3, title: 'Disaster Preparedness', description: 'Educate yourself and others on landslide early warning systems.' },
      { id: 4, title: 'Rainwater Harvesting', description: 'Install basic rainwater collection systems for household use.' },
    ],
    community: [
      { id: 1, title: 'Community Forest Management', description: 'Work with local tribes to sustainably manage community forests.' },
      { id: 2, title: 'Early Landslide Warning Systems', description: 'Develop community-driven monitoring for rainfall and slope stability.' },
      { id: 3, title: 'Climate Education Programs', description: 'Organize workshops on climate change impacts and adaptation measures.' },
    ],
    policy: [
      { id: 1, title: 'Mountain Ecosystem Conservation', description: 'Implement policies to protect fragile Himalayan ecosystems.' },
      { id: 2, title: 'Disaster Risk Reduction Plans', description: 'Create district-level landslide and flood mitigation strategies.' },
      { id: 3, title: 'Forest Protection Laws', description: 'Enforce stronger forest conservation and anti-logging regulations.' },
    ]
  },
  
  
  

  
  Assam: {
    issues: [
      { id: 1, title: 'Annual Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Riverbank Erosion', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Biodiversity Threats', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Elevate Homes', description: 'Use stilt house designs to reduce flood damage in flood-prone areas.' },
      { id: 2, title: 'Participate in Biodiversity Drives', description: 'Support Kaziranga and other wildlife conservation initiatives.' },
      { id: 3, title: 'Waste Management', description: 'Properly dispose of waste to prevent clogging of drainage during floods.' },
      { id: 4, title: 'Rainwater Harvesting', description: 'Install rainwater collection to prepare for seasonal dry periods after floods.' },
    ],
    community: [
      { id: 1, title: 'Community Flood Shelters', description: 'Help establish and maintain flood shelters and stock them with essentials.' },
      { id: 2, title: 'Riverbank Protection Programs', description: 'Support bamboo plantation and other natural riverbank strengthening projects.' },
      { id: 3, title: 'Biodiversity Awareness', description: 'Create local campaigns for wildlife protection and anti-poaching efforts.' },
    ],
    policy: [
      { id: 1, title: 'Integrated Flood Management', description: 'Develop catchment area treatment and improve embankment infrastructure.' },
      { id: 2, title: 'Riverbank Erosion Policies', description: 'Implement strong riverbank stabilization projects in high-risk districts.' },
      { id: 3, title: 'Wildlife Corridor Protection', description: 'Protect and expand wildlife corridors connecting key habitats.' },
    ]
  },
  Bihar: {
    issues: [
      { id: 1, title: 'Flooding in Northern Regions', severity: 'high', icon: 'Droplets' },
      { id: 2, title: 'River Pollution', severity: 'medium', icon: 'Droplet' },
      { id: 3, title: 'Deforestation', severity: 'medium', icon: 'TreePine' },
    ],
    personal: [
      { id: 1, title: 'Water Conservation', description: 'Practice water-saving habits to reduce pressure on polluted rivers.' },
      { id: 2, title: 'Support Tree Planting', description: 'Participate in state-led initiatives to increase forest cover in Bihar.' },
      { id: 3, title: 'Flood Preparedness', description: 'Prepare an emergency kit and stay informed during monsoon season.' },
      { id: 4, title: 'Proper Waste Disposal', description: 'Prevent garbage from entering rivers by disposing of waste properly.' },
    ],
    community: [
      { id: 1, title: 'Community Drainage Maintenance', description: 'Organize local groups to clear blocked drains before monsoon.' },
      { id: 2, title: 'River Cleaning Drives', description: 'Support Ganga and other river-cleanup campaigns.' },
      { id: 3, title: 'Afforestation Campaigns', description: 'Collaborate on planting drives, especially in flood-prone zones.' },
    ],
    policy: [
      { id: 1, title: 'Flood Management Plans', description: 'Strengthen embankments and promote flood-resilient agriculture.' },
      { id: 2, title: 'River Pollution Control', description: 'Enforce stricter regulations against industrial dumping.' },
      { id: 3, title: 'Forest Regeneration Programs', description: 'Fund and expand rural afforestation programs.' },
    ]
  },
  
  Chhattisgarh: {
    issues: [
      { id: 1, title: 'Mining Pollution', severity: 'high', icon: 'Factory' },
      { id: 2, title: 'Deforestation', severity: 'high', icon: 'TreePine' },
      { id: 3, title: 'Water Contamination', severity: 'medium', icon: 'Droplet' },
    ],
    personal: [
      { id: 1, title: 'Reduce Water Usage', description: 'Conserve clean water, especially in mining-affected regions.' },
      { id: 2, title: 'Promote Reforestation', description: 'Participate in local tree plantation drives to rebuild forests.' },
      { id: 3, title: 'Support Sustainable Mining', description: 'Advocate for responsible mining and reclamation practices.' },
      { id: 4, title: 'Waste Management', description: 'Segregate and properly dispose of waste to prevent soil contamination.' },
    ],
    community: [
      { id: 1, title: 'Community Water Testing', description: 'Organize periodic testing of groundwater for pollutants.' },
      { id: 2, title: 'Forest Watch Groups', description: 'Create groups to monitor and protect local forests.' },
      { id: 3, title: 'Eco-awareness Drives', description: 'Promote awareness about the environmental cost of unregulated mining.' },
    ],
    policy: [
      { id: 1, title: 'Strict Mining Regulations', description: 'Implement tougher pollution controls on mining operations.' },
      { id: 2, title: 'Afforestation Mandates', description: 'Mandate reforestation in mining lease agreements.' },
      { id: 3, title: 'Clean Water Access Programs', description: 'Expand clean drinking water initiatives in rural areas.' },
    ]
  },
  
  Goa: {
    issues: [
      { id: 1, title: 'Coastal Erosion', severity: 'high', icon: 'Wind' },
      { id: 2, title: 'Tourism Impact', severity: 'medium', icon: 'Beach' },
      { id: 3, title: 'Loss of Biodiversity', severity: 'medium', icon: 'TreePine' },
    ],
    personal: [
      { id: 1, title: 'Eco-friendly Tourism', description: 'Choose eco-resorts and minimize plastic use when visiting beaches.' },
      { id: 2, title: 'Beach Cleanups', description: 'Participate in or organize local beach cleanup drives.' },
      { id: 3, title: 'Support Wildlife Sanctuaries', description: 'Visit and donate to wildlife conservation centers.' },
      { id: 4, title: 'Avoid Sand Mining', description: 'Report illegal sand mining activities to local authorities.' },
    ],
    community: [
      { id: 1, title: 'Local Eco-tourism Initiatives', description: 'Promote and develop sustainable tourism models.' },
      { id: 2, title: 'Community Conservation Efforts', description: 'Establish conservation clubs to protect forests and beaches.' },
      { id: 3, title: 'Coastal Monitoring Groups', description: 'Monitor beach health and alert authorities to erosion issues.' },
    ],
    policy: [
      { id: 1, title: 'Coastal Protection Laws', description: 'Enforce stricter rules against construction near beaches.' },
      { id: 2, title: 'Sustainable Tourism Policies', description: 'Implement eco-certifications for hotels and tour operators.' },
      { id: 3, title: 'Biodiversity Preservation', description: 'Expand protected areas and wildlife corridors.' },
    ]
  },
  
  Gujarat: {
    issues: [
      { id: 1, title: 'Drought', severity: 'high', icon: 'Droplet' },
      { id: 2, title: 'Industrial Pollution', severity: 'high', icon: 'Factory' },
      { id: 3, title: 'Desertification', severity: 'medium', icon: 'Sun' },

    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rooftop rainwater harvesting to combat water scarcity.' },
      { id: 2, title: 'Reduce Industrial Waste', description: 'Advocate for and personally practice responsible waste disposal.' },
      { id: 3, title: 'Plant Drought-Resistant Trees', description: 'Help green arid areas with hardy native plants.' },
      { id: 4, title: 'Solar Energy Usage', description: 'Switch to solar appliances to reduce dependence on thermal power.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Campaigns', description: 'Lead or participate in campaigns promoting efficient water use.' },
      { id: 2, title: 'Industrial Monitoring Groups', description: 'Form citizen groups to monitor pollution near industrial zones.' },
      { id: 3, title: 'Desert Greening Projects', description: 'Support efforts to stabilize soils in desert-prone areas.' },
    ],
    policy: [
      { id: 1, title: 'Drought Management Plans', description: 'Strengthen watershed management and drought-resilient agriculture.' },
      { id: 2, title: 'Stricter Industrial Regulation', description: 'Enforce emissions and waste disposal regulations.' },
      { id: 3, title: 'Expansion of Solar Parks', description: 'Invest in large-scale solar energy projects across Gujarat.' },
    ]
  },
  Haryana :{
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Agricultural Overuse of Water', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rooftop rainwater harvesting systems to improve water availability.' },
      { id: 2, title: 'Planting Trees', description: 'Contribute to green cover by planting trees in your locality.' },
      { id: 3, title: 'Efficient Water Use', description: 'Adopt water-saving practices at home and in agriculture.' },
      { id: 4, title: 'Reduce Plastic Usage', description: 'Reduce plastic waste by opting for eco-friendly alternatives.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Initiatives', description: 'Participate in or organize community campaigns for water conservation.' },
      { id: 2, title: 'Pollution Awareness Programs', description: 'Promote awareness about air pollution and its effects on health.' },
      { id: 3, title: 'Sustainable Agriculture Workshops', description: 'Encourage farmers to adopt water-efficient practices.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Implement state-level policies for equitable water distribution.' },
      { id: 2, title: 'Air Quality Monitoring', description: 'Implement stricter air quality standards for industrial and vehicle emissions.' },
      { id: 3, title: 'Promotion of Organic Farming', description: 'Promote sustainable agricultural practices and reduce the use of harmful chemicals.' },
    ]
  },
  HimachalPradesh : {
    issues: [
      { id: 1, title: 'Flash Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Soil Erosion', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Deforestation', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Water Conservation', description: 'Reduce water wastage and install water-saving devices in your home.' },
      { id: 2, title: 'Forest Conservation', description: 'Support reforestation projects and avoid activities that harm forests.' },
      { id: 3, title: 'Support Eco-Friendly Practices', description: 'Switch to organic products and reduce plastic use.' },
      { id: 4, title: 'Rainwater Harvesting', description: 'Harvest rainwater to replenish water sources in your home and garden.' },
    ],
    community: [
      { id: 1, title: 'Flood Relief Programs', description: 'Join local initiatives to provide relief to flood-affected communities.' },
      { id: 2, title: 'Soil Erosion Prevention Projects', description: 'Promote initiatives that help prevent soil erosion in hilly areas.' },
      { id: 3, title: 'Community Forest Protection', description: 'Collaborate with local forest departments to protect and conserve forests.' },
    ],
    policy: [
      { id: 1, title: 'Flood Mitigation Plans', description: 'Develop infrastructure to mitigate flooding risks in high-risk areas.' },
      { id: 2, title: 'Forest Conservation Policies', description: 'Implement stricter forest management policies to curb illegal logging and deforestation.' },
      { id: 3, title: 'Promotion of Green Energy', description: 'Invest in hydroelectric and solar power as renewable energy alternatives.' },
    ],
  },
  Jharkhand :{
    issues: [
      { id: 1, title: 'Mining-Induced Pollution', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Lack of Healthcare Infrastructure', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Reduce Plastic Waste', description: 'Use reusable bags and avoid single-use plastic products.' },
      { id: 2, title: 'Support Local Eco-Friendly Practices', description: 'Encourage the use of eco-friendly products and sustainable farming techniques.' },
      { id: 3, title: 'Waste Management', description: 'Practice proper waste segregation and reduce waste generation.' },
      { id: 4, title: 'Energy Conservation', description: 'Use energy-efficient appliances and reduce electricity consumption.' },
    ],
    community: [
      { id: 1, title: 'Clean-Up Drives', description: 'Organize or participate in clean-up drives in industrial and urban areas.' },
      { id: 2, title: 'Afforestation Programs', description: 'Participate in tree planting and afforestation drives in deforested regions.' },
      { id: 3, title: 'Healthcare Support Programs', description: 'Support programs that enhance healthcare facilities in underserved areas.' },
    ],
    policy: [
      { id: 1, title: 'Strict Pollution Control Measures', description: 'Enforce stringent pollution control measures in mining areas and industrial zones.' },
      { id: 2, title: 'Forest Restoration Projects', description: 'Promote large-scale reforestation and afforestation projects.' },
      { id: 3, title: 'Healthcare Infrastructure Development', description: 'Increase government spending on healthcare infrastructure in rural areas.' },
    ],
  },
  Karnataka :{
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Urbanization', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to conserve water.' },
      { id: 2, title: 'Solar Power Usage', description: 'Switch to solar power systems to reduce reliance on non-renewable energy.' },
      { id: 3, title: 'Tree Plantation', description: 'Plant trees to reduce urban heat island effect and improve air quality.' },
      { id: 4, title: 'Water Efficient Practices', description: 'Use water-saving devices and practices in daily life.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Programs', description: 'Lead or participate in programs that focus on water conservation in communities.' },
      { id: 2, title: 'Air Quality Monitoring', description: 'Help monitor air quality in urban areas and advocate for better policies.' },
      { id: 3, title: 'Sustainable Urban Planning', description: 'Advocate for green building initiatives and sustainable urban planning.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Implement water conservation programs and infrastructure upgrades.' },
      { id: 2, title: 'Air Quality Standards', description: 'Strengthen air pollution control measures in urban areas.' },
      { id: 3, title: 'Promotion of Green Technologies', description: 'Invest in green technology initiatives such as solar and wind energy.' },
    ],
  },
  Kerala: {
    issues: [
      { id: 1, title: 'Coastal Erosion', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Monsoon Flooding', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Biodiversity Loss', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater collection systems to manage heavy rainfall and conserve water.' },
      { id: 2, title: 'Restore Mangroves', description: 'Participate in local mangrove restoration efforts to protect coastal areas.' },
      { id: 3, title: 'Sustainable Fishing', description: 'Support sustainable fishing practices to preserve marine ecosystems.' },
      { id: 4, title: 'Eco-friendly Home Design', description: 'Implement traditional Kerala architecture principles for climate-resilient housing.' },
    ],
    community: [
      { id: 1, title: 'Early Warning Systems', description: 'Develop community-based flood and landslide warning networks.' },
      { id: 2, title: 'Wetland Conservation', description: 'Restore and protect local wetlands that act as natural flood barriers.' },
      { id: 3, title: 'Sustainable Tourism', description: 'Promote ecotourism that protects rather than harms natural ecosystems.' },
    ],
    policy: [
      { id: 1, title: 'Coastal Zone Management', description: 'Implement science-based coastal management policies to address erosion.' },
      { id: 2, title: 'Forest Conservation', description: 'Strengthen protections for the Western Ghats and enforce anti-deforestation laws.' },
      { id: 3, title: 'Climate-Resilient Agriculture', description: 'Develop policies supporting traditional, climate-adapted agricultural practices.' },
    ]
  },
  MadhyaPradesh : {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Soil Degradation', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install systems to capture and store rainwater to mitigate water scarcity.' },
      { id: 2, title: 'Afforestation', description: 'Contribute to planting trees to combat deforestation and soil erosion.' },
      { id: 3, title: 'Sustainable Agriculture', description: 'Adopt organic farming practices and use natural fertilizers.' },
      { id: 4, title: 'Reduce Plastic Waste', description: 'Opt for eco-friendly alternatives to reduce plastic usage.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Campaigns', description: 'Lead or participate in local water conservation efforts and awareness programs.' },
      { id: 2, title: 'Tree Plantation Drives', description: 'Organize community tree planting events to reforest local areas.' },
      { id: 3, title: 'Soil Conservation Initiatives', description: 'Promote and engage in soil restoration activities in agriculture communities.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Implement efficient water management systems for agricultural and urban areas.' },
      { id: 2, title: 'Forest Protection Laws', description: 'Strengthen forest protection policies to prevent illegal logging and deforestation.' },
      { id: 3, title: 'Sustainable Agriculture Policies', description: 'Support policies that promote sustainable farming practices and soil conservation.' },
    ],
  },
  Maharashtra :{
    issues: [
      { id: 1, title: 'Frequent Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Deforestation', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Install Rain Barrels', description: 'Collect rainwater to reduce runoff and conserve water during non-monsoon periods.' },
      { id: 2, title: 'Use Public Transport', description: 'Reduce personal vehicle usage to decrease air pollution in urban areas.' },
      { id: 3, title: 'Support Local Reforestation', description: 'Join or donate to Western Ghats tree planting initiatives to restore natural habitats.' },
      { id: 4, title: 'Create Urban Gardens', description: 'Convert available space into small gardens to improve urban ecosystems.' },
    ],
    community: [
      { id: 1, title: 'Urban Flood Management', description: 'Develop community-wide drainage systems and implement early warning mechanisms.' },
      { id: 2, title: 'Clean Air Initiatives', description: 'Organize community air quality monitoring and implement vehicle-free days.' },
      { id: 3, title: 'Green Space Development', description: 'Convert unused urban areas into parks and community gardens.' },
    ],
    policy: [
      { id: 1, title: 'Flood Zone Regulations', description: 'Update building codes in coastal areas and implement stricter development guidelines.' },
      { id: 2, title: 'Industrial Emissions Standards', description: 'Enforce stricter controls on industrial emissions in Mumbai-Pune industrial corridor.' },
      { id: 3, title: 'Western Ghats Protection', description: 'Strengthen legal protections for the Western Ghats and enforce conservation laws.' },
    ],
  },
  
  Manipur :{
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Soil Erosion', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Biodiversity Loss', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to mitigate flood risks and conserve water.' },
      { id: 2, title: 'Forest Conservation', description: 'Support afforestation and reforestation efforts to prevent soil erosion and protect biodiversity.' },
      { id: 3, title: 'Sustainable Agriculture', description: 'Adopt sustainable farming practices to reduce environmental impact and improve soil health.' },
      { id: 4, title: 'Community Clean-Up Initiatives', description: 'Organize or join community-driven clean-up programs to reduce pollution.' },
    ],
    community: [
      { id: 1, title: 'Flood Preparedness Programs', description: 'Develop community-based flood preparedness and early warning systems.' },
      { id: 2, title: 'Biodiversity Preservation', description: 'Organize community programs focused on preserving local biodiversity and habitats.' },
      { id: 3, title: 'Sustainable Forestry Projects', description: 'Promote sustainable forest management practices within local communities.' },
    ],
    policy: [
      { id: 1, title: 'Flood Mitigation Infrastructure', description: 'Develop infrastructure to mitigate flood damage and enhance early warning systems.' },
      { id: 2, title: 'Biodiversity Protection Laws', description: 'Strengthen policies to protect endangered species and preserve natural ecosystems.' },
      { id: 3, title: 'Soil Conservation Policies', description: 'Implement policies to combat soil erosion and improve soil fertility for agriculture.' },
    ],
  },
  Meghalaya :{
    issues: [
      { id: 1, title: 'Landslides', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Water Pollution', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Collect rainwater to mitigate water shortages during dry spells.' },
      { id: 2, title: 'Support Local Forest Conservation', description: 'Participate in or fund local forest protection programs.' },
      { id: 3, title: 'Reduce Pollution', description: 'Use biodegradable products and reduce the use of plastic.' },
      { id: 4, title: 'Plant Trees', description: 'Join local tree planting initiatives to prevent deforestation and stabilize soil.' },
    ],
    community: [
      { id: 1, title: 'Landslide Awareness Campaigns', description: 'Develop community awareness programs on landslide risks and prevention.' },
      { id: 2, title: 'Community Clean-Up Drives', description: 'Organize or participate in community clean-up efforts to tackle water pollution.' },
      { id: 3, title: 'Forest Preservation Initiatives', description: 'Create and support initiatives that help preserve Meghalaya’s rich biodiversity.' },
    ],
    policy: [
      { id: 1, title: 'Flood and Landslide Prevention', description: 'Implement stronger infrastructure to prevent and mitigate landslides and floods.' },
      { id: 2, title: 'Forest Management and Conservation', description: 'Create and enforce policies that protect and restore Meghalaya’s forests.' },
      { id: 3, title: 'Water Quality Monitoring', description: 'Develop policies to monitor and reduce pollution in water sources.' },
    ],
  },
  Mizoram : {
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Soil Erosion', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to combat water scarcity.' },
      { id: 2, title: 'Sustainable Agriculture Practices', description: 'Adopt sustainable farming techniques that reduce soil erosion and water usage.' },
      { id: 3, title: 'Tree Planting', description: 'Participate in or organize local tree planting initiatives to restore deforested areas.' },
      { id: 4, title: 'Eco-Friendly Living', description: 'Use eco-friendly products and reduce consumption of plastic.' },
    ],
    community: [
      { id: 1, title: 'Flood Risk Management', description: 'Organize community-level flood management plans and awareness campaigns.' },
      { id: 2, title: 'Soil Erosion Prevention Programs', description: 'Participate in initiatives to prevent soil erosion and conserve land.' },
      { id: 3, title: 'Sustainable Forestry Initiatives', description: 'Support programs focused on sustainable forestry and forest management.' },
    ],
    policy: [
      { id: 1, title: 'Flood Mitigation Infrastructure', description: 'Develop and maintain infrastructure to reduce the impact of floods on communities.' },
      { id: 2, title: 'Forest Protection Laws', description: 'Implement stricter laws to prevent deforestation and illegal logging.' },
      { id: 3, title: 'Sustainable Agriculture Support', description: 'Create policies that support sustainable agricultural practices and crop diversification.' },
    ],
  },
  Nagaland :{
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Biodiversity Loss', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Capture rainwater for irrigation and household use to reduce water dependence.' },
      { id: 2, title: 'Support Local Forestry Projects', description: 'Participate in or donate to local forest preservation efforts.' },
      { id: 3, title: 'Sustainable Agriculture', description: 'Encourage and practice sustainable farming methods that protect natural ecosystems.' },
      { id: 4, title: 'Reduce Waste', description: 'Engage in waste reduction by avoiding single-use plastics and encouraging recycling.' },
    ],
    community: [
      { id: 1, title: 'Flood Resilience Programs', description: 'Develop and implement community flood resilience plans and training.' },
      { id: 2, title: 'Biodiversity Conservation', description: 'Organize or support initiatives that preserve Nagaland’s unique biodiversity.' },
      { id: 3, title: 'Sustainable Livelihood Initiatives', description: 'Support projects that promote sustainable livelihoods for local communities.' },
    ],
    policy: [
      { id: 1, title: 'Flood Prevention Infrastructure', description: 'Develop flood prevention infrastructure and create a state-level flood resilience strategy.' },
      { id: 2, title: 'Forest Conservation Laws', description: 'Create stronger policies for forest protection and reforestation efforts.' },
      { id: 3, title: 'Biodiversity Protection Policies', description: 'Promote policies to protect Nagaland’s unique species and habitats.' },
    ],
  },
  Odisha: {
    issues: [
      { id: 1, title: 'Coastal Erosion', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Cyclones', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Flooding', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater collection systems to manage excess rainfall during monsoons.' },
      { id: 2, title: 'Plant Mangroves', description: 'Participate in mangrove restoration to protect coastal ecosystems.' },
      { id: 3, title: 'Sustainable Fishing Practices', description: 'Promote and practice sustainable fishing to protect marine life.' },
      { id: 4, title: 'Eco-friendly Housing', description: 'Use sustainable materials and techniques to build climate-resilient homes.' },
    ],
    community: [
      { id: 1, title: 'Coastal Protection Programs', description: 'Engage in or support programs that focus on coastal protection from erosion and storms.' },
      { id: 2, title: 'Cyclone Awareness Campaigns', description: 'Organize awareness campaigns about cyclone preparedness and evacuation plans.' },
      { id: 3, title: 'Flood Control Measures', description: 'Support and help implement flood control initiatives in vulnerable regions.' },
    ],
    policy: [
      { id: 1, title: 'Cyclone Resilience Infrastructure', description: 'Develop and strengthen infrastructure to mitigate cyclone damage.' },
      { id: 2, title: 'Coastal Zone Management', description: 'Implement policies for sustainable management and protection of coastal areas.' },
      { id: 3, title: 'Flood Management Policies', description: 'Establish state-level flood management plans and early warning systems.' },
    ],
  },
  Punjab: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Soil Degradation', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to address water scarcity.' },
      { id: 2, title: 'Support Sustainable Farming', description: 'Encourage and adopt sustainable farming practices that conserve water and soil.' },
      { id: 3, title: 'Reduce Pollution', description: 'Opt for eco-friendly alternatives to reduce air and soil pollution.' },
      { id: 4, title: 'Tree Planting', description: 'Engage in tree planting initiatives to combat soil degradation.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Campaigns', description: 'Lead or participate in campaigns that encourage water-saving practices.' },
      { id: 2, title: 'Air Pollution Monitoring', description: 'Organize air pollution monitoring activities to raise awareness about the issue.' },
      { id: 3, title: 'Soil Conservation Programs', description: 'Engage in or support soil conservation and restoration programs.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Implement policies to efficiently manage water resources and promote conservation.' },
      { id: 2, title: 'Pollution Control Measures', description: 'Enforce stricter pollution control measures to reduce air and soil pollution.' },
      { id: 3, title: 'Soil Protection Laws', description: 'Introduce laws to protect and restore soil fertility across agricultural regions.' },
    ],
  },
  Rajasthan: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Desertification', severity: 'high', icon: <Sun className="h-5 w-5" /> },
      { id: 3, title: 'Air Pollution', severity: 'medium', icon: <Factory className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to combat water scarcity in arid regions.' },
      { id: 2, title: 'Plant Drought-Resistant Trees', description: 'Support and plant drought-resistant trees to help fight desertification.' },
      { id: 3, title: 'Reduce Water Wastage', description: 'Adopt water-saving practices in daily life, especially in agriculture.' },
      { id: 4, title: 'Solar Energy Usage', description: 'Switch to solar energy sources to reduce dependence on conventional power.' },
    ],
    community: [
      { id: 1, title: 'Desertification Awareness', description: 'Organize awareness programs to educate communities about desertification and its impacts.' },
      { id: 2, title: 'Water Conservation Programs', description: 'Lead or join water conservation programs that aim to reduce water wastage.' },
      { id: 3, title: 'Renewable Energy Initiatives', description: 'Support renewable energy projects, especially solar power, to reduce reliance on non-renewable resources.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Introduce policies for better management of water resources and equitable distribution.' },
      { id: 2, title: 'Desertification Mitigation', description: 'Create policies to tackle desertification and promote land restoration programs.' },
      { id: 3, title: 'Promotion of Solar Power', description: 'Incentivize the use of solar energy through subsidies and policy support.' },
    ],
  },
  Sikkim: {
    issues: [
      { id: 1, title: 'Glacial Melting', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Landslides', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Biodiversity Loss', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Water Conservation', description: 'Use water-saving methods in daily life to conserve water from glacial sources.' },
      { id: 2, title: 'Forest Conservation', description: 'Join or support forest protection initiatives to maintain biodiversity.' },
      { id: 3, title: 'Waste Reduction', description: 'Reduce waste generation and opt for eco-friendly products.' },
      { id: 4, title: 'Promote Sustainable Tourism', description: 'Encourage and support eco-friendly tourism practices that do not harm the environment.' },
    ],
    community: [
      { id: 1, title: 'Landslide Risk Awareness', description: 'Conduct community-based programs to raise awareness about landslide risks.' },
      { id: 2, title: 'Biodiversity Protection Campaigns', description: 'Support or participate in campaigns focused on protecting Sikkim’s unique biodiversity.' },
      { id: 3, title: 'Eco-friendly Tourism Development', description: 'Promote the development of sustainable tourism that benefits both the environment and local communities.' },
    ],
    policy: [
      { id: 1, title: 'Glacial Conservation Policies', description: 'Implement policies to monitor and protect glaciers and mountain ecosystems.' },
      { id: 2, title: 'Disaster Risk Reduction Policies', description: 'Strengthen policies to reduce landslide and other natural disaster risks in mountainous regions.' },
      { id: 3, title: 'Biodiversity Conservation Laws', description: 'Create policies to protect and conserve the diverse species found in Sikkim’s natural habitats.' },
    ],
  },
  Tamil_Nadu: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Coastal Vulnerability', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Heat Waves', severity: 'medium', icon: <Sun className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Water Conservation', description: 'Install low-flow fixtures and practice greywater recycling for gardening.' },
      { id: 2, title: 'Heat-Resistant Housing', description: 'Use traditional cooling techniques and heat-reflective materials in home construction.' },
      { id: 3, title: 'Energy Efficiency', description: 'Install solar panels and energy-efficient appliances to reduce carbon footprint.' },
      { id: 4, title: 'Native Gardening', description: 'Plant drought-resistant native species that require less water.' },
    ],
    community: [
      { id: 1, title: 'Lake Restoration', description: 'Participate in local water body cleanup and restoration initiatives.' },
      { id: 2, title: 'Community Rainwater Harvesting', description: 'Implement neighborhood-scale rainwater collection systems.' },
      { id: 3, title: 'Coastal Restoration', description: 'Support mangrove and coral reef restoration projects along the coast.' },
    ],
    policy: [
      { id: 1, title: 'Water Management Reform', description: 'Implement comprehensive water management policies addressing overexploitation.' },
      { id: 2, title: 'Coastal Infrastructure', description: 'Develop climate-resilient coastal infrastructure and early warning systems.' },
      { id: 3, title: 'Renewable Energy Transition', description: 'Accelerate transition to wind and solar energy to reduce emissions.' },
    ]
  },
  Telangana: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Urban Heat Island Effect', severity: 'medium', icon: <Sun className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install rainwater harvesting systems to address water scarcity.' },
      { id: 2, title: 'Reduce Plastic Usage', description: 'Reduce plastic waste and switch to sustainable alternatives.' },
      { id: 3, title: 'Plant Trees', description: 'Contribute to planting trees to reduce the urban heat island effect.' },
      { id: 4, title: 'Efficient Water Use', description: 'Adopt water-saving techniques in daily life to reduce water wastage.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Campaigns', description: 'Join or lead community initiatives to promote water conservation.' },
      { id: 2, title: 'Pollution Control Drives', description: 'Organize or participate in drives to reduce air and water pollution.' },
      { id: 3, title: 'Urban Cooling Initiatives', description: 'Support projects aimed at cooling urban areas through green spaces.' },
    ],
    policy: [
      { id: 1, title: 'Water Management Policies', description: 'Create and enforce policies for equitable water distribution and management.' },
      { id: 2, title: 'Pollution Reduction Regulations', description: 'Implement stricter industrial pollution control policies.' },
      { id: 3, title: 'Urban Cooling Strategies', description: 'Develop and promote policies for reducing the urban heat island effect.' },
    ],
  },
  Tripura: {
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Soil Erosion', severity: 'medium', icon: <Droplets className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Flood Preparedness', description: 'Stay informed and prepared for floods by having a disaster response plan.' },
      { id: 2, title: 'Tree Plantation', description: 'Plant native trees to support biodiversity and combat deforestation.' },
      { id: 3, title: 'Soil Erosion Prevention', description: 'Adopt soil conservation practices to prevent erosion in agricultural areas.' },
      { id: 4, title: 'Rainwater Harvesting', description: 'Implement rainwater harvesting methods to store water during the monsoon season.' },
    ],
    community: [
      { id: 1, title: 'Flood Awareness Campaigns', description: 'Organize campaigns to raise awareness about flood risks and preparedness.' },
      { id: 2, title: 'Deforestation Awareness', description: 'Join or support initiatives focused on reducing deforestation and promoting afforestation.' },
      { id: 3, title: 'Soil Conservation Workshops', description: 'Conduct workshops to educate farmers and communities about soil erosion prevention.' },
    ],
    policy: [
      { id: 1, title: 'Flood Management Plans', description: 'Create and enforce flood management plans for vulnerable regions.' },
      { id: 2, title: 'Forest Protection Laws', description: 'Strengthen laws to protect forests and prevent illegal logging.' },
      { id: 3, title: 'Soil Protection Policies', description: 'Implement policies that promote sustainable farming practices to prevent soil erosion.' },
    ],
  },
  UttarPradesh: {
    issues: [
      { id: 1, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 2, title: 'Water Pollution', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 3, title: 'Flooding', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Use Public Transport', description: 'Reduce air pollution by using public transport instead of private vehicles.' },
      { id: 2, title: 'Water Conservation', description: 'Implement water-saving measures in daily life to conserve water resources.' },
      { id: 3, title: 'Reduce Waste Generation', description: 'Reduce waste and promote recycling to combat water and soil pollution.' },
      { id: 4, title: 'Tree Plantation', description: 'Plant trees to help combat air pollution and improve the environment.' },
    ],
    community: [
      { id: 1, title: 'Air Quality Monitoring', description: 'Organize community initiatives to monitor and improve air quality.' },
      { id: 2, title: 'Water Pollution Awareness', description: 'Raise awareness about water pollution and encourage cleaner water practices.' },
      { id: 3, title: 'Flood Preparedness Programs', description: 'Develop community-based programs to prepare for and manage flood risks.' },
    ],
    policy: [
      { id: 1, title: 'Air Quality Improvement Policies', description: 'Implement strict air pollution controls for industrial and vehicular emissions.' },
      { id: 2, title: 'Water Pollution Control', description: 'Enforce stricter regulations for industries to prevent water contamination.' },
      { id: 3, title: 'Flood Risk Mitigation', description: 'Create flood management strategies and improve infrastructure in flood-prone areas.' },
    ],
  },
  Uttarakhand: {
    issues: [
      { id: 1, title: 'Landslides', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 2, title: 'Flooding', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 3, title: 'Deforestation', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Disaster Preparedness', description: 'Stay prepared for natural disasters like landslides and floods by having a clear plan.' },
      { id: 2, title: 'Tree Plantation', description: 'Support reforestation efforts and plant trees to prevent landslides.' },
      { id: 3, title: 'Water Conservation', description: 'Use water-saving techniques to conserve resources, especially in mountainous areas.' },
      { id: 4, title: 'Sustainable Practices', description: 'Adopt sustainable farming and lifestyle practices to protect natural habitats.' },
    ],
    community: [
      { id: 1, title: 'Landslide Risk Reduction Programs', description: 'Create community initiatives focused on reducing landslide risks.' },
      { id: 2, title: 'Flood Awareness Campaigns', description: 'Organize campaigns to educate people on flood preparedness and disaster management.' },
      { id: 3, title: 'Deforestation Awareness', description: 'Lead programs to raise awareness about the importance of forest conservation.' },
    ],
    policy: [
      { id: 1, title: 'Landslide Mitigation Policies', description: 'Develop and enforce policies to prevent and mitigate landslide risks.' },
      { id: 2, title: 'Flood Management Strategies', description: 'Implement flood management plans and improve early warning systems.' },
      { id: 3, title: 'Forest Protection Laws', description: 'Strengthen forest protection policies to prevent illegal logging and deforestation.' },
    ],
  },
  WestBengal: {
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Coastal Erosion', severity: 'medium', icon: <Droplets className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Flood Preparedness', description: 'Stay informed and prepared for floods by having a disaster response plan.' },
      { id: 2, title: 'Reduce Plastic Usage', description: 'Reduce plastic waste and switch to sustainable alternatives.' },
      { id: 3, title: 'Plant Trees', description: 'Contribute to planting trees to combat air pollution and restore ecosystems.' },
      { id: 4, title: 'Water Conservation', description: 'Adopt water-saving measures at home to conserve resources.' },
    ],
    community: [
      { id: 1, title: 'Flood Awareness Programs', description: 'Organize or participate in programs to raise awareness about flood risks.' },
      { id: 2, title: 'Air Pollution Reduction Initiatives', description: 'Take part in community drives to reduce air pollution in urban areas.' },
      { id: 3, title: 'Coastal Protection Projects', description: 'Support efforts to protect coastal areas from erosion and restore habitats.' },
    ],
    policy: [
      { id: 1, title: 'Flood Management Policies', description: 'Implement policies for better flood management and infrastructure development.' },
      { id: 2, title: 'Air Quality Standards', description: 'Strengthen air pollution controls to meet national air quality standards.' },
      { id: 3, title: 'Coastal Zone Management', description: 'Implement policies to prevent coastal erosion and protect marine biodiversity.' },
    ],
  },
  Andaman_and_Nicobar_Islands: {
    issues: [
      { id: 1, title: 'Coral Reef Degradation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 2, title: 'Plastic Pollution', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 3, title: 'Tropical Storms', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Plastic Waste Reduction', description: 'Reduce plastic use and participate in beach clean-ups to protect marine life.' },
      { id: 2, title: 'Marine Conservation', description: 'Support efforts to protect coral reefs and marine ecosystems.' },
      { id: 3, title: 'Sustainable Fishing', description: 'Adopt sustainable fishing practices to preserve marine biodiversity.' },
      { id: 4, title: 'Disaster Preparedness', description: 'Create a disaster response plan for tropical storms and tsunamis.' },
    ],
    community: [
      { id: 1, title: 'Coral Reef Protection Programs', description: 'Participate in or support programs focused on protecting coral reefs.' },
      { id: 2, title: 'Plastic Waste Awareness Campaigns', description: 'Raise awareness about plastic pollution and its impact on marine life.' },
      { id: 3, title: 'Disaster Response Drills', description: 'Organize or join community drills for tropical storm and tsunami preparedness.' },
    ],
    policy: [
      { id: 1, title: 'Coral Reef Protection Policies', description: 'Enforce policies to protect coral reefs from degradation and pollution.' },
      { id: 2, title: 'Plastic Waste Management Regulations', description: 'Implement regulations to reduce plastic pollution on the islands.' },
      { id: 3, title: 'Disaster Preparedness Plans', description: 'Develop and enforce comprehensive disaster preparedness plans for the region.' },
    ],
  },
  Chandigarh: {
    issues: [
      { id: 1, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 2, title: 'Water Pollution', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 3, title: 'Waste Management', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Use Public Transport', description: 'Reduce air pollution by using public transport or carpooling.' },
      { id: 2, title: 'Water Conservation', description: 'Adopt water-saving measures at home and work to conserve water resources.' },
      { id: 3, title: 'Waste Segregation', description: 'Practice proper waste segregation and recycling to reduce waste accumulation.' },
      { id: 4, title: 'Tree Plantation', description: 'Support green initiatives by planting trees and improving urban green cover.' },
    ],
    community: [
      { id: 1, title: 'Air Pollution Reduction Programs', description: 'Join community programs that aim to reduce air pollution and promote clean air.' },
      { id: 2, title: 'Water Conservation Campaigns', description: 'Participate in or organize campaigns to raise awareness about water conservation.' },
      { id: 3, title: 'Waste Management Initiatives', description: 'Support or organize local efforts to improve waste management in urban areas.' },
    ],
    policy: [
      { id: 1, title: 'Air Quality Standards', description: 'Strengthen air quality standards and enforce pollution controls in the region.' },
      { id: 2, title: 'Water Pollution Control', description: 'Implement stricter regulations on water pollution and wastewater treatment.' },
      { id: 3, title: 'Waste Management Policies', description: 'Develop and enforce policies for efficient waste segregation and recycling.' },
    ],
  },
  Dadra_and_Nagar_Haveli: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Deforestation', severity: 'high', icon: <TreePine className="h-5 w-5" /> },
      { id: 3, title: 'Land Degradation', severity: 'medium', icon: <Sun className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Install systems for collecting and reusing rainwater to combat water scarcity.' },
      { id: 2, title: 'Tree Plantation', description: 'Plant trees in your locality to improve air quality and combat deforestation.' },
      { id: 3, title: 'Soil Conservation', description: 'Adopt practices that prevent soil erosion and preserve land quality.' },
      { id: 4, title: 'Energy Conservation', description: 'Reduce energy consumption and use energy-efficient appliances at home.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Drives', description: 'Participate in local initiatives focused on efficient water use and management.' },
      { id: 2, title: 'Reforestation Programs', description: 'Support or organize tree planting programs to restore forest cover.' },
      { id: 3, title: 'Soil Conservation Workshops', description: 'Educate local farmers and residents on soil preservation techniques.' },
    ],
    policy: [
      { id: 1, title: 'Sustainable Water Management', description: 'Implement policies for efficient water management and conservation.' },
      { id: 2, title: 'Forest Protection Laws', description: 'Strengthen laws to prevent illegal logging and promote reforestation.' },
      { id: 3, title: 'Land Degradation Mitigation', description: 'Create policies to restore and conserve degraded lands in the region.' },
    ],
  },
  Delhi: {
    issues: [
      { id: 1, title: 'Severe Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 2, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 3, title: 'Urban Heat Island', severity: 'medium', icon: <Thermometer className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Use Air Purifiers', description: 'Install air purifiers in homes, especially during winter months when pollution peaks.' },
      { id: 2, title: 'Water Conservation', description: 'Install water-efficient fixtures and practice rainwater harvesting.' },
      { id: 3, title: 'Use Public Transport', description: 'Utilize Delhi Metro and public buses to reduce vehicle emissions.' },
      { id: 4, title: 'Terrace Gardening', description: 'Create rooftop gardens to help reduce heat island effect and improve air quality.' },
    ],
    community: [
      { id: 1, title: 'Car-Free Sundays', description: 'Implement car-free zones in neighborhoods to reduce emissions and promote community engagement.' },
      { id: 2, title: 'Community Water Management', description: 'Develop community rainwater harvesting systems and water recycling programs.' },
      { id: 3, title: 'Urban Forestation', description: 'Plant trees along roads and in public spaces to combat heat island effect and air pollution.' },
    ],
    policy: [
      { id: 1, title: 'Strict Vehicle Emission Standards', description: 'Enforce tougher emission norms and accelerate transition to electric public transport.' },
      { id: 2, title: 'Industrial Relocation', description: 'Relocate high-polluting industries outside the city limits.' },
      { id: 3, title: 'Water Resource Management', description: 'Implement comprehensive Yamuna river restoration and protection policies.' },
    ]
  },
  Jammu_and_Kashmir: {
    issues: [
      { id: 1, title: 'Flooding', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 2, title: 'Air Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Glacial Melting', severity: 'medium', icon: <Droplets className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Flood Preparedness', description: 'Create a flood emergency plan and stay informed during the monsoon season.' },
      { id: 2, title: 'Plant Trees', description: 'Contribute to reforestation by planting trees in flood-prone areas.' },
      { id: 3, title: 'Air Pollution Awareness', description: 'Adopt clean air practices and spread awareness about air quality issues.' },
      { id: 4, title: 'Water Conservation', description: 'Use water-saving devices and adopt conservation methods to ensure sustainable water use.' },
    ],
    community: [
      { id: 1, title: 'Flood Relief Initiatives', description: 'Volunteer or donate to flood relief programs and disaster preparedness initiatives.' },
      { id: 2, title: 'Air Quality Monitoring', description: 'Start community-based air quality monitoring programs to assess pollution levels.' },
      { id: 3, title: 'Glacial Protection Programs', description: 'Support initiatives to slow down the melting of glaciers and preserve water sources.' },
    ],
    policy: [
      { id: 1, title: 'Flood Management Strategies', description: 'Implement flood risk management policies and flood-resilient infrastructure.' },
      { id: 2, title: 'Air Quality Regulations', description: 'Implement stricter regulations on industrial emissions and vehicle pollution.' },
      { id: 3, title: 'Glacier Preservation Policies', description: 'Create policies to protect glaciers and ensure the sustainable use of water resources.' },
    ],
  },
  Ladakh: {
    issues: [
      { id: 1, title: 'Water Scarcity', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Desertification', severity: 'high', icon: <Sun className="h-5 w-5" /> },
      { id: 3, title: 'Climate Change', severity: 'medium', icon: <AlertTriangle className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Water Conservation', description: 'Adopt water-saving techniques like rainwater harvesting to combat scarcity.' },
      { id: 2, title: 'Reduce Carbon Footprint', description: 'Use sustainable transportation options and reduce energy consumption.' },
      { id: 3, title: 'Plant Drought-Resistant Plants', description: 'Support planting of hardy plants that can survive in arid conditions.' },
      { id: 4, title: 'Support Renewable Energy', description: 'Install solar panels or adopt other renewable energy sources at home.' },
    ],
    community: [
      { id: 1, title: 'Water Conservation Campaigns', description: 'Organize or participate in campaigns promoting efficient water use.' },
      { id: 2, title: 'Desertification Prevention Projects', description: 'Support community efforts to reduce desertification and improve soil quality.' },
      { id: 3, title: 'Renewable Energy Awareness', description: 'Educate the community about the benefits of renewable energy sources like solar and wind.' },
    ],
    policy: [
      { id: 1, title: 'Water Resource Management', description: 'Implement policies for better water distribution and conservation in the region.' },
      { id: 2, title: 'Desertification Control Policies', description: 'Enforce regulations to combat desertification and promote soil preservation.' },
      { id: 3, title: 'Promotion of Renewable Energy', description: 'Encourage the adoption of solar, wind, and other renewable energy sources.' },
    ],
  },
  Lakshadweep: {
    issues: [
      { id: 1, title: 'Coastal Erosion', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Marine Pollution', severity: 'high', icon: <Factory className="h-5 w-5" /> },
      { id: 3, title: 'Coral Bleaching', severity: 'medium', icon: <TreePine className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Plastic Waste Reduction', description: 'Reduce plastic usage and participate in beach clean-up programs to protect marine life.' },
      { id: 2, title: 'Support Coral Reef Restoration', description: 'Get involved in local efforts to restore coral reefs and protect marine biodiversity.' },
      { id: 3, title: 'Sustainable Fishing', description: 'Adopt sustainable fishing practices and educate others about the importance of marine ecosystems.' },
      { id: 4, title: 'Water Conservation', description: 'Practice water-saving methods and install systems to efficiently use water.' },
    ],
    community: [
      { id: 1, title: 'Coral Reef Protection Programs', description: 'Participate in or support programs that protect and restore coral reefs.' },
      { id: 2, title: 'Marine Pollution Awareness Campaigns', description: 'Join local efforts to raise awareness about the dangers of marine pollution.' },
      { id: 3, title: 'Beach Clean-ups', description: 'Organize or participate in community beach clean-up initiatives to keep the coastal areas free from waste.' },
    ],
    policy: [
      { id: 1, title: 'Coastal Zone Management', description: 'Implement policies to combat coastal erosion and protect fragile ecosystems.' },
      { id: 2, title: 'Marine Pollution Control', description: 'Enforce regulations to reduce marine pollution and protect marine life.' },
      { id: 3, title: 'Coral Reef Protection Policies', description: 'Strengthen legal protections for coral reefs and other marine ecosystems.' },
    ],
  },
  Puducherry: {
    issues: [
      { id: 1, title: 'Coastal Erosion', severity: 'high', icon: <Droplets className="h-5 w-5" /> },
      { id: 2, title: 'Urban Flooding', severity: 'high', icon: <AlertTriangle className="h-5 w-5" /> },
      { id: 3, title: 'Waste Management', severity: 'medium', icon: <Factory className="h-5 w-5" /> },
    ],
    personal: [
      { id: 1, title: 'Rainwater Harvesting', description: 'Set up rainwater harvesting systems at home to manage water and reduce flooding.' },
      { id: 2, title: 'Proper Waste Disposal', description: 'Practice waste segregation and recycling to improve local waste management.' },
      { id: 3, title: 'Plant Coastal Vegetation', description: 'Support planting of vegetation like mangroves to prevent coastal erosion.' },
      { id: 4, title: 'Use Eco-friendly Products', description: 'Switch to biodegradable products to reduce plastic and chemical waste.' },
    ],
    community: [
      { id: 1, title: 'Flood Preparedness Programs', description: 'Participate in community initiatives for flood risk education and emergency preparedness.' },
      { id: 2, title: 'Beach Clean-up Drives', description: 'Organize and take part in clean-up drives to protect coastal ecosystems.' },
      { id: 3, title: 'Sustainable Waste Management Projects', description: 'Collaborate with communities to promote recycling and proper waste disposal.' },
    ],
    policy: [
      { id: 1, title: 'Coastal Zone Management Plans', description: 'Support the development and implementation of policies protecting the coast from erosion.' },
      { id: 2, title: 'Urban Drainage Improvements', description: 'Strengthen policies for better urban planning and flood mitigation infrastructure.' },
      { id: 3, title: 'Solid Waste Management Regulations', description: 'Promote stricter regulations for solid waste handling and promote recycling programs.' },
    ],
  },
   
};

// List of all Indian states and union territories
const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

const RecommendationsPage: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('Kerala');

  // If the selected state doesn't have data, provide a fallback
  const stateData = stateRecommendations[selectedState as keyof typeof stateRecommendations] || 
    stateRecommendations['Goa'];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-climate-alert-red/20 text-climate-alert-red border-climate-alert-red hover:bg-climate-alert-red/30';
      case 'medium':
        return 'bg-climate-alert-orange/20 text-climate-alert-orange border-climate-alert-orange hover:bg-climate-alert-orange/30';
      case 'low':
        return 'bg-climate-alert-yellow/20 text-climate-alert-yellow border-climate-alert-yellow hover:bg-climate-alert-yellow/30';
      default:
        return 'bg-climate-blue/20 text-climate-blue border-climate-blue hover:bg-climate-blue/30';
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        <h1 className="climate-heading mb-8">Climate Recommendations for Indian States</h1>
        
        <div className="max-w-md mx-auto mb-8">
          <label className="block mb-2 text-sm font-medium text-foreground">Select State</label>
          <Select value={selectedState} onValueChange={setSelectedState}>
            <SelectTrigger>
              <SelectValue placeholder="Select a state" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {states.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Climate Issues in {selectedState}</CardTitle>
            <CardDescription>
              Current environmental challenges that require attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stateData.issues.map((issue) => (
                <Card key={issue.id} className="overflow-hidden border-2 border-muted">
                  <CardHeader className="p-4 bg-muted/50">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {issue.icon}
                        {issue.title}
                      </CardTitle>
                      <Badge className={getSeverityColor(issue.severity)}>
                        {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommendations for {selectedState}</CardTitle>
            <CardDescription>
              AI-generated suggestions to address climate issues based on latest environmental data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="personal">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">Personal Actions</TabsTrigger>
                <TabsTrigger value="community">Community Initiatives</TabsTrigger>
                <TabsTrigger value="policy">Policy Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="personal" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stateData.personal.map((item) => (
                    <Card key={item.id} className="overflow-hidden border-l-4 border-l-primary">
                      <CardHeader className="p-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Lightbulb className="h-5 w-5 text-primary" />
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="community" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stateData.community.map((item) => (
                    <Card key={item.id} className="overflow-hidden border-l-4 border-l-secondary">
                      <CardHeader className="p-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Lightbulb className="h-5 w-5 text-secondary" />
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="policy" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stateData.policy.map((item) => (
                    <Card key={item.id} className="overflow-hidden border-l-4 border-l-climate-blue">
                      <CardHeader className="p-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Lightbulb className="h-5 w-5 text-climate-blue" />
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default RecommendationsPage;
