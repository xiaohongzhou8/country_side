const menuCategories = [
  {
    id: 'soups', en: 'Soups', nl: 'Soepen',
    items: `
1|Country Side soup|Soep Country Side|5,00|Duck, chicken and vegetables in a lightly spicy duck broth.|Eend, kip en groenten in een licht pikante eendenbouillon.
2|Chinese mushroom soup with chicken|Chinese champignonsoep met kip|3,50
3|Mushroom soup with chicken|Champignonsoep met kip|3,50
4|Bamboo soup with chicken|Bamboesoep met kip|3,50
5|Shark fin soup with crab and chicken|Haaivinnensoep met krab en kip|4,50
6|Tomato soup|Tomatensoep|3,50
7|Chicken soup|Kippensoep|3,50
8|Wonton soup|Wantansoep|5,00
9|Lobster soup|Kreeftensoep|5,00
10|Sam Sie soup|Sam Sie soep|4,50|Clear soup with chicken, shrimp and crab.|Heldere soep met kip, garnalen en krab.`
  },
  {
    id: 'starters', en: 'Starters', nl: 'Voorgerechten',
    items: `
12|Roasted pork ribs|Geroosterde varkensribbetjes|5,00
13|Chicken satay (3 pieces)|Kippensaté (3 stuks)|5,50
14|Prawn satay (3 pieces)|Garnalensaté (3 stuks)|8,00
15|Special spring rolls (2 pieces)|Loempia speciaal (2 stuks)|3,50
16|Prawn crackers|Kroepoek|2,50
17|Mini spring rolls (8 pieces)|Mini loempia's (8 stuks)|4,50
18|Special Chinese spring rolls (3 pieces)|Chinese loempia speciaal (3 stuks)|4,00
19|Fried wontons (8 pieces)|Gebakken wantan (8 stuks)|5,00
20|Fried banana with honey|Gebakken banaan met honing|3,00
21|Special dim sum|Dim Sum Speciaal|7,50|Ha Kao, Shao Mai, fried wonton, samosa spring roll and mini spring roll.|Ha Kao, Shao Mai, gebakken wantan, samosaloempia en mini loempia.
23|Shao Mai|Shao Mai|4,00|Steamed meat dumplings.|Gestoomde vleespasteitjes.
24|Ha Kao|Ha Kao|4,80|Steamed prawn dumplings.|Gestoomde garnalenpasteitjes.
25|Atjar|Atjar|3,00|Sweet-and-sour vegetables.|Zoetzure groenten.`
  },
  {
    id: 'sides', en: 'Side dishes', nl: 'Bijgerechten',
    items: `
26|Curry sauce|Kerriesaus|3,00
27|Spicy sauce|Pikante saus|3,00
28|Sweet-and-sour sauce|Zoetzure saus|3,00
29|Nasi Goreng|Nasi Goreng|6,00|Small portion: € 3,50.|Kleine portie: € 3,50.
30|Bami Goreng|Bami Goreng|9,60|Chinese noodles.|Chinese noedels.
31|Fries|Frieten|3,00`
  },
  {
    id: 'nasi', en: 'Nasi Goreng', nl: 'Nasi Goreng',
    noteEn: 'Fried rice dishes.', noteNl: 'Gebakken rijstgerechten.',
    items: `
33|Nasi Goreng Country Side|Nasi Goreng Country Side|14,00|Mixed meats and one prawn.|Diverse vleessoorten en één garnaal.
34|Nasi Goreng Country Side special|Nasi Goreng Country Side speciaal|16,50|Babi pangang, satay, Koe Lo Kai and chicken curry.|Babi pangang, saté, Koe Lo Kai en kip kerrie.
35|Nasi Goreng with prawns and vegetables|Nasi Goreng met grote garnalen en groenten|17,50
36|Nasi Goreng Yeung Chow|Nasi Goreng Yeung Chow|14,00|Shrimp, crab, roast pork and vegetables.|Garnalen, krab, geroosterd varkensvlees en groenten.
37|Nasi Goreng with beef and vegetables|Nasi Goreng met runderlapjes en groenten|14,00
38|Nasi Goreng with chicken and vegetables|Nasi Goreng met kippenfilet en groenten|12,50
39|Nasi Goreng with chicken satay (3 pieces)|Nasi Goreng met kipsaté (3 stuks)|12,50
40|Nasi Goreng Singapore style|Nasi Goreng à la Singapore|14,00|Roast pork, small shrimp and crab in curry.|Geroosterd varkensvlees, kleine garnalen en krab in kerrie.`
  },
  {
    id: 'bami', en: 'Bami Goreng', nl: 'Bami Goreng',
    noteEn: 'Fried noodle dishes.', noteNl: 'Gebakken noedelgerechten.',
    items: `
41|Bami Goreng Country Side|Bami Goreng Country Side|15,00|Mixed meats and one prawn.|Diverse vleessoorten en één garnaal.
42|Bami Goreng Country Side special|Bami Goreng Country Side speciaal|16,50|Babi pangang, satay, Koe Lo Kai and chicken curry.|Babi pangang, saté, Koe Lo Kai en kip kerrie.
43|Bami Goreng with prawns and vegetables|Bami Goreng met grote garnalen en groenten|17,50
44|Bami Goreng with beef and vegetables|Bami Goreng met runderlapjes en groenten|15,50
45|Bami Goreng with chicken and vegetables|Bami Goreng met kippenfilet en groenten|14,50
46|Bami Goreng with chicken satay (3 pieces)|Bami Goreng met kipsaté (3 stuks)|14,50`
  },
  {
    id: 'miefang', en: 'Miefang Goreng', nl: 'Miefang Goreng',
    noteEn: 'Fine rice noodle dishes.', noteNl: 'Gerechten met fijne rijstnoedels.',
    items: `
47|Miefang Goreng Country Side|Miefang Goreng Country Side|15,00|Mixed meats and one prawn.|Diverse vleessoorten en één garnaal.
48|Miefang Goreng Country Side special|Miefang Goreng Country Side speciaal|16,50|Babi pangang, satay, Koe Lo Kai and chicken curry.|Babi pangang, saté, Koe Lo Kai en kip kerrie.
49|Miefang Goreng Yeung Chow|Miefang Goreng Yeung Chow|16,00|Shrimp, roast suckling pig, crab and vegetables.|Garnalen, geroosterd speenvarken, krab en groenten.
50|Miefang Goreng with prawns and vegetables|Miefang Goreng met grote garnalen en groenten|17,50
51|Miefang Goreng with beef and vegetables|Miefang Goreng met runderlapjes en groenten|15,50
52|Miefang Goreng with chicken and vegetables|Miefang Goreng met kippenfilet en groenten|14,50
53|Miefang Goreng Singapore style|Miefang Goreng à la Singapore|16,00|Roast pork, shrimp and crab in curry.|Geroosterd varkensvlees, garnalen en krab in kerrie.
54|Vegetarian Miefang Goreng|Miefang Goreng vegetarisch|12,00`
  },
  {
    id: 'beef', en: 'Beef', nl: 'Rundergerechten', side: true,
    items: `
55|Beef with mushrooms|Runderlapjes met champignons|14,50
56|Beef with bamboo shoots|Runderlapjes met bamboe|14,50
57|Beef with pineapple and fruit sauce|Runderlapjes met ananas en vruchtensaus|14,50
58|Beef with fresh tomatoes|Runderlapjes met verse tomaten|14,50
59|Beef in spicy sauce|Runderlapjes in pikante saus|14,50
60|Beef in Bali sauce|Runderlapjes in Balisaus|14,50|Spicy.|Pittig.
61|Beef with peppers and black bean sauce|Runderlapjes met paprika en zwartebonensaus|14,50
62|Beef in curry sauce|Runderlapjes in kerriesaus|14,50
63|Beef with two Chinese mushrooms in oyster sauce|Runderlapjes met twee soorten Chinese paddenstoelen in oestersaus|16,50
64|Country Side special|Country Side speciaal|16,50|Mixed meats and fresh broccoli.|Diverse vleessoorten en verse broccoli.
66|Five-spice beef|Runderlapjes met vijf kruiden|14,50
67|Beef with fresh broccoli in oyster sauce|Runderlapjes met verse broccoli in oestersaus|14,50
68|Beef in Kongpo sauce with cashews|Runderlapjes in Kongpo saus met cashewnoten|14,50
69|Beef with asparagus and cream sauce|Runderlapjes met asperges en roomsaus|14,50`
  },
  {
    id: 'duck', en: 'Duck', nl: 'Eendgerechten', side: true,
    items: `
70|Peking duck with orange and Grand Marnier|Peking eend met sinaasappel en Grand Marnier|17,00
71|Peking duck in Kongpo sauce with cashews|Peking eend in Kongpo saus met cashewnoten|17,00|Mildly spicy.|Licht pikant.
72|Peking duck in spicy sauce|Peking eend in pikante saus|16,50
73|Peking duck in curry sauce|Peking eend in kerriesaus|16,50
74|Peking duck with bamboo shoots|Peking eend met bamboe|16,50
75|Peking duck with pineapple|Peking eend met ananas|16,50
76|Peking duck with two Chinese mushrooms in oyster sauce|Peking eend met twee soorten Chinese paddenstoelen in oestersaus|17,00`
  },
  {
    id: 'frogs-legs', en: 'Frog legs', nl: 'Kikkerbilletjes', side: true,
    items: `
78|Frog legs with onion and garlic|Kikkerbilletjes met uien en look|15,00
79|Breaded frog legs with sweet-and-sour sauce|Gepaneerde kikkerbilletjes met zoetzure saus|15,50
80|Frog legs in Bali sauce|Kikkerbilletjes in Balisaus|15,00|Spicy.|Pittig.
81|Frog legs in curry sauce|Kikkerbilletjes in kerriesaus|15,00
82|Frog legs in spicy sauce|Kikkerbilletjes in pikante saus|15,00
83|Frog legs with chilli and herbs|Kikkerbilletjes met Spaanse pepers en fijne kruiden|15,00`
  },
  {
    id: 'prawns', en: 'Prawns', nl: 'Grote garnalen', side: true,
    items: `
84|Ha Lok|Ha Lok|18,50|House specialty: grilled shell-on prawns in tomato sauce, flambéed with French cognac.|Specialiteit van het huis: gegrilde ongepelde garnalen in tomatensaus, geflambeerd met Franse cognac.
86|Battered prawns with spicy sauce|Gebakken garnalen in deegkorst met pikante saus|18,50
87|Grilled shell-on prawns with chilli|Gegrilde ongepelde garnalen met Spaanse pepers|18,50
88|Prawns with onion and garlic|Grote garnalen met ui en look|17,50
89|Prawns with mushrooms|Grote garnalen met champignons|17,50
90|Prawns with peppers and black bean sauce|Grote garnalen met paprika en zwartebonensaus|17,50
91|Prawns with fresh tomatoes|Grote garnalen met verse tomaten|17,50
92|Prawns in curry sauce|Grote garnalen in kerriesaus|17,50
94|Prawns in Kongpo sauce with cashews|Grote garnalen in Kongpo saus met cashewnoten|17,50
95|Prawns in spicy sauce|Grote garnalen in pikante saus|17,50
96|Prawns with fresh broccoli in oyster sauce|Grote garnalen met verse broccoli in oestersaus|18,50
97|Prawns with two Chinese mushrooms in oyster sauce|Grote garnalen met twee soorten Chinese paddenstoelen in oestersaus|18,50
98|Prawns with asparagus and cream sauce|Grote garnalen met asperges en roomsaus|18,50`
  },
  {
    id: 'chicken', en: 'Chicken', nl: 'Kipgerechten', side: true,
    items: `
101|Tong Fong Kai|Tong Fong Kai|14,50|Fried chicken prepared in the Chinese tradition.|Gebakken kippenfilet, op Chinese wijze bereid.
103|Koe Lo Kai|Koe Lo Kai|13,80|Breaded chicken breast in sweet-and-sour sauce.|Gepaneerde kippenborst in zoetzure saus.
104|Chicken with mushrooms|Kippenfilet met champignons|13,30
105|Chicken with bamboo shoots|Kippenfilet met bamboe|13,30
106|Chicken with pineapple and fruit sauce|Kippenfilet met ananas en vruchtensaus|13,30
107|Chicken in spicy sauce|Kippenfilet met pikante saus|13,30
108|Chicken with fresh tomatoes|Kippenfilet met verse tomaten|13,30
109|Chicken with peppers and black bean sauce|Kippenfilet met paprika en zwartebonensaus|13,30
110|Chicken in curry sauce|Kippenfilet met kerriesaus|13,30
111|Chicken with two Chinese mushrooms in oyster sauce|Kippenfilet met twee soorten Chinese paddenstoelen in oestersaus|14,00
113|Chicken in Kongpo sauce with cashews|Kippenfilet in Kongpo saus met cashewnoten|14,00
115|Chicken with onion and garlic|Kippenfilet met uien en look|13,30
116|Chicken with fresh broccoli|Kippenfilet met verse broccoli|14,00
117|Chicken with asparagus and cream sauce|Kippenfilet met asperges en roomsaus|14,00`
  },
  {
    id: 'pork', en: 'Pork', nl: 'Varkensvlees', side: true,
    items: `
121|Tja Sil|Tja Sil|15,50|Sliced roast suckling pig with sweet-and-sour sauce.|Geroosterd speenvarken in plakjes met zoetzure saus.
122|Woi Tja Sil|Woi Tja Sil|15,50|Sliced roast suckling pig with bamboo, mushrooms, onion, leek and house sauce.|Geroosterd speenvarken met bamboe, champignons, ui, prei en huissaus.
123|Woi Pai Kwak|Woi Pai Kwak|15,50|Roast pork ribs prepared like Woi Tja Sil.|Geroosterde varkensribben, bereid zoals Woi Tja Sil.
124|Babi pangang|Babi pangang|15,90|Grilled lean pork with spicy sauce.|Gegrild mager varkensvlees met pikante saus.
125|Koe Lo Yuk|Koe Lo Yuk|13,50|Breaded pork pieces in sweet-and-sour sauce.|Gepaneerde vleesblokjes in zoetzure saus.
126|Pork with mushrooms|Varkensvlees met champignons|13,50
127|Pork in curry sauce|Varkensvlees in kerriesaus|13,50
128|Pork with fresh tomatoes|Varkensvlees met verse tomaten|13,50
129|Pork with peppers and black bean sauce|Varkensvlees met paprika en zwartebonensaus|13,50
130|Pork with two Chinese mushrooms in oyster sauce|Varkensvlees met twee soorten Chinese paddenstoelen in oestersaus|14,80
131|Pork with asparagus and cream sauce|Varkensvlees met asperges en roomsaus|13,50
132|Pork in Kongpo sauce with cashews|Varkensvlees in Kongpo saus met cashewnoten|13,50
134|Pork with pineapple and fruit sauce|Varkensvlees met ananas en vruchtensaus|13,50
135|Pork in spicy sauce|Varkensvlees in pikante saus|13,50
136|Roast pork ribs in sweet-and-sour sauce|Geroosterde varkensribben in zoetzure saus|15,50`
  },
  {
    id: 'sole', en: 'Sole fillet', nl: 'Tongfilet', side: true,
    items: `
137|Breaded sole fillet in sweet-and-sour sauce|Gepaneerde tongfilet in zoetzure saus|17,00
138|Roast sole fillet with onion and garlic|Gebraden tongfilet met uien en look|16,50
139|Roast sole fillet with peppers and black bean sauce|Gebraden tongfilet met paprika en zwartebonensaus|16,50
140|Roast sole fillet in curry sauce|Gebraden tongfilet in kerriesaus|16,50
141|Samkwak|Samkwak|19,00|Poached sole fillet with whisky sauce, shrimp, crab and mushrooms.|Gepocheerde tongfilet met whiskysaus, garnalen, krab en champignons.
142|Breaded sole fillet with chilli|Gepaneerde tongfilet met Spaanse pepers|17,00
144|Roast sole fillet in Kongpo sauce with cashews|Gebraden tongfilet in Kongpo saus met cashewnoten|17,00
145|Roast sole fillet with two Chinese mushrooms in oyster sauce|Gebraden tongfilet met twee soorten Chinese paddenstoelen in oestersaus|17,90`
  },
  {
    id: 'squid', en: 'Squid', nl: 'Inktvis', side: true,
    items: `
146|Squid with two Chinese mushrooms in oyster sauce|Inktvis met twee soorten Chinese paddenstoelen in oestersaus|15,50
148|Squid in Kongpo sauce with cashews|Inktvis in Kongpo saus met cashewnoten|15,50
150|Breaded squid with chilli and herbs|Gepaneerde inktvis met Spaanse pepers en tuinkruiden|14,50
151|Breaded squid with onion and garlic|Gepaneerde inktvis met uien en look|14,50
152|Squid with peppers and black bean sauce|Inktvis met paprika en zwartebonensaus|14,50
153|Squid in Bali sauce|Inktvis in Balisaus|14,50|Spicy.|Pittig.
154|Squid in curry sauce|Inktvis in kerriesaus|14,50`
  },
  {
    id: 'tjap-tjoy', en: 'Tjap Tjoy', nl: 'Tjap Tjoy', side: true,
    items: `
155|Tjap Tjoy Country Side|Tjap Tjoy Country Side|14,50|Mixed meats and one prawn.|Diverse vleessoorten en één garnaal.
156|Tjap Tjoy with prawns|Tjap Tjoy met grote garnalen|17,50
157|Tjap Tjoy with pork|Tjap Tjoy met varkensvlees|13,50
158|Tjap Tjoy with chicken|Tjap Tjoy met kippenfilet|13,50
159|Vegetarian Tjap Tjoy|Tjap Tjoy vegetarisch|11,50
160|Tjap Tjoy with beef|Tjap Tjoy met runderlapjes|14,50`
  },
  {
    id: 'chap-kam', en: 'Chap Kam', nl: 'Chap Kam',
    noteEn: 'A selection of seasonal vegetables.', noteNl: 'Diverse seizoensgroenten.',
    items: `
161|Chap Kam with chicken|Chap Kam met kippenfilet|13,50
162|Chap Kam with beef|Chap Kam met runderlapjes|14,50
163|Chap Kam with pork|Chap Kam met varkensvlees|13,50
164|Chap Kam with prawns|Chap Kam met garnalen|17,50
165|Chap Kam with sole fillet|Chap Kam met tongfilet|16,90
166|Chap Kam with frog legs|Chap Kam met kikkerbilletjes|14,50
167|Chap Kam with squid|Chap Kam met inktvis|13,50
168|Chap Kam with Peking duck|Chap Kam met Peking eend|16,20
169|Vegetarian Chap Kam|Chap Kam vegetarisch|12,50`
  },
  {
    id: 'egg', en: 'Egg dishes', nl: 'Eiergerechten',
    noteEn: 'Chinese omelette with Nasi Goreng.', noteNl: 'Chinese omelet met Nasi Goreng.',
    items: `
176|Vegetarian Foe Yong Hai|Foe Yong Hai vegetarisch|12,50
177|Foe Yong Hai with chicken|Foe Yong Hai met kippenblokjes|13,50
178|Foe Yong Hai with small shrimp and roast meat|Foe Yong Hai met kleine garnalen en geroosterd vlees|13,50
179|Foe Yong Hai with large Chinese prawns|Foe Yong Hai met grote Chinese garnalen|17,50
180|Foe Yong Hai Country Side|Foe Yong Hai Country Side|14,50|Mixed meats and one prawn.|Diverse vleessoorten en één garnaal.`
  },
  {
    id: 'specials', en: 'Recommended specials', nl: 'Speciaal aanbevolen',
    items: `
181|Chicken three ways (2 people)|Kip op drie wijzen (2 personen)|30,80|Chicken in curry sauce, chicken with pineapple, chicken with onion and garlic, and Nasi Goreng.|Kip in kerriesaus, kip met ananas, kip met ui en look, en Nasi Goreng.
182|Duck three ways (2 people)|Eend op drie wijzen (2 personen)|45,00|Peking duck with Grand Marnier, with vegetables, and in curry sauce; Nasi Goreng.|Peking eend met Grand Marnier, met groenten en in kerriesaus; Nasi Goreng.
183|Prawns three ways (2 people)|Garnalen op drie wijzen (2 personen)|48,00|Lobster soup, Chap Kam with prawns, prawns with onion and garlic, prawns in curry sauce, and Nasi Goreng.|Kreeftensoep, Chap Kam met garnalen, garnalen met ui en look, garnalen in kerriesaus en Nasi Goreng.
184|Chinese sharing menu|Chinese rijsttafel||For 2: € 42,80; 3: € 64,20; 4: € 85,60. For two: mushroom or bamboo soup, prawn crackers, prawns with onion and garlic (2 per person), Babi pangang, Koe Lo Yok, beef Tjap Tjoy and Nasi Goreng Yeung Chow. For three, also chicken curry; for four, also Chap Kam with frog legs.|Voor 2: € 42,80; 3: € 64,20; 4: € 85,60. Voor twee: champignon- of bamboesoep, kroepoek, garnalen met ui en look (2 per persoon), Babi pangang, Koe Lo Yok, Tjap Tjoy met rundvlees en Nasi Goreng Yeung Chow. Vanaf drie ook kip kerrie; vanaf vier ook Chap Kam met kikkerbilletjes.
185|Seafood sharing menu|Seafood menu||For 2: € 52,80; 3: € 79,20; 4: € 105,60. For two: lobster soup, Samkwak, frog legs with onion and garlic, squid curry and Nasi Goreng Yeung Chow. For three, also Ha Lok (3 per person); for four, also Chap Kam with sole fillet.|Voor 2: € 52,80; 3: € 79,20; 4: € 105,60. Voor twee: kreeftensoep, Samkwak, kikkerbilletjes met ui en look, inktvis in kerrie en Nasi Goreng Yeung Chow. Vanaf drie ook Ha Lok (3 per persoon); vanaf vier ook Chap Kam met tongfilet.
186|Country Side sharing menu|Rijsttafel Country Side||For 2: € 46,80; 3: € 70,20; 4: € 93,60; 5: € 117,00. For two: Country Side soup, samosa and mini spring rolls (4 pieces), Peking duck with Grand Marnier, prawns with onion and garlic (4 per person), beef Chap Kam and Nasi Goreng Yeung Chow. For three, also Woi Tja Sil; for four, also squid in Bali sauce; for five, also Chinese-style chicken.|Voor 2: € 46,80; 3: € 70,20; 4: € 93,60; 5: € 117,00. Voor twee: soep Country Side, samosa's en mini loempia's (4 stuks), Peking eend met Grand Marnier, garnalen met ui en look (4 per persoon), Chap Kam met rundvlees en Nasi Goreng Yeung Chow. Vanaf drie ook Woi Tja Sil; vanaf vier ook inktvis in Balisaus; vanaf vijf ook kip op Chinese wijze.
187|Szechuan sharing menu|Szechuan rijsttafel||For 2: € 46,80; 3: € 70,20; 4: € 93,60. For two: Chinese mushroom soup, fried wontons (2 per person), five-spice beef, chicken with Yu Shen sauce, Peking duck with pineapple and Nasi Yeung Chow. For three, also pork in Kongpo sauce with cashews; for four, also prawns with mushrooms.|Voor 2: € 46,80; 3: € 70,20; 4: € 93,60. Voor twee: Chinese champignonsoep, gebakken wantan (2 per persoon), rundvlees met vijfkruidensaus, kip met Yu Shen saus, Peking eend met ananas en Nasi Yeung Chow. Vanaf drie ook varkensvlees in Kongpo saus met cashewnoten; vanaf vier ook garnalen met champignons.`
  },
  {
    id: 'lunch-box', en: 'Lunch box special', nl: 'Lunchbox speciaal',
    noteEn: 'Saturday 11:30–14:00, except public holidays. Choose four mini spring rolls or chicken soup or tomato soup.',
    noteNl: 'Zaterdag van 11.30 tot 14.00 uur, niet op feestdagen. Kies vier mini loempia’s of kippen- of tomatensoep.',
    items: `
1|Koe Lo Yok|Ko Lo Yok|10,00|Breaded pork with sweet-and-sour sauce.|Gepaneerd varkensvlees met zoetzure saus.
2|Babi pangang|Babi pangang|11,00|Grilled lean pork in spicy sauce.|Gegrild mager varkensvlees in pikante saus.
3|Nasi with chicken|Nasi met kippenfilet|10,00
4|Bami with chicken|Bami met kippenfilet|10,00
5|Miefang with chicken|Miefang met kippenfilet|10,00
6|Chicken with pineapple|Kippenfilet met ananas|10,00
7|Chicken in curry sauce|Kippenfilet met kerriesaus|10,00
8|Pork in spicy sauce|Varkensvlees met pikante saus|10,00
9|Nasi Yeung Chow|Nasi Yeung Chow|10,00|Rice with small shrimp, crab and roast pork.|Rijst met kleine garnalen, krab en geroosterd varkensvlees.
10|Beef with mushrooms|Runderlapjes met champignons|11,00
11|Tjap Tjoy with chicken|Tjap Tjoy met kippenfilet|10,00`
  }
];

const menuNav = document.querySelector('#menu-nav');
const menuSections = document.querySelector('#menu-sections');

function translatedElement(tag, english, dutch) {
  const element = document.createElement(tag);
  element.textContent = english;
  element.dataset.nl = dutch;
  return element;
}

menuCategories.forEach((category) => {
  const link = translatedElement('a', category.en, category.nl);
  link.href = `#${category.id}`;
  menuNav.append(link);

  const section = document.createElement('section');
  section.className = 'menu-section';
  section.id = category.id;
  const heading = document.createElement('div');
  heading.className = 'section-heading';
  const headingContent = document.createElement('div');
  headingContent.append(translatedElement('h2', category.en, category.nl));
  if (category.side) {
    headingContent.append(translatedElement('p', 'Served with your choice of fried rice or fries.', 'Met gebakken rijst of frieten naar keuze.'));
  } else if (category.noteEn) {
    headingContent.append(translatedElement('p', category.noteEn, category.noteNl));
  }
  heading.append(headingContent);
  section.append(heading);

  const grid = document.createElement('div');
  grid.className = 'menu-grid';
  category.items.trim().split('\n').forEach((row) => {
    const [number, english, dutch, price, descriptionEn, descriptionNl] = row.split('|');
    const item = document.createElement('article');
    item.className = 'menu-item';
    const title = document.createElement('div');
    title.append(translatedElement('h3', `${number}. ${english}`, `${number}. ${dutch}`));
    if (price) {
      const amount = document.createElement('span');
      amount.textContent = `€ ${price}`;
      title.append(amount);
    }
    item.append(title);
    if (descriptionEn) item.append(translatedElement('p', descriptionEn, descriptionNl));
    grid.append(item);
  });
  section.append(grid);
  menuSections.append(section);
});
