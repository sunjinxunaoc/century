// Shared technical layout; every language supplies its own editorial text.
const dimensions = `<div class="table-wrap"><table><tbody><tr><td>TR161 / VAMD161</td><td>Φ16 × 34.5 mm</td><td>Φ11.5 mm / .453&quot;</td><td>HG2 / RW12 / NH2 / GT</td></tr></tbody></table></div>`

function article(copy) {
  const [title, desc, imgAlt, date, headings, paragraphs, applications, installation, faq, labels] = copy
  const link = (href, text) => `<a href="${href}">${text}</a>`
  return {
    title, desc, imgAlt, date, seoTitle: title, seoDescription: desc,
    seoKeywords: `${title}, TR161, VAMD161, Φ16 × 34.5mm, Φ11.5mm, HG2, RW12, NH2, GT`,
    faq: faq.map(([q, a]) => ({ q, a })),
    content: `<p>${paragraphs[0]}</p>
      <h2>${headings[0]}</h2><p>${paragraphs[1]}</p><p>${paragraphs[2]}</p>
      <h2>${headings[1]}</h2><p>${paragraphs[3]}</p>
      <div class="table-wrap"><table><thead><tr><th>${labels[0]}</th><th>TR161</th><th>TR413 / TR414</th></tr></thead><tbody>
      <tr><td>${labels[1]}</td><td>${labels[2]}</td><td>${labels[3]}</td></tr>
      <tr><td>${labels[4]}</td><td>11.5 mm / .453&quot;</td><td>11.5 mm / .453&quot;</td></tr>
      <tr><td>${labels[5]}</td><td>Φ16 × 34.5 mm</td><td>TR413: 32 mm / TR414: 38 mm</td></tr>
      <tr><td>${labels[6]}</td><td>${labels[7]}</td><td>${labels[8]}</td></tr>
      <tr><td>${labels[9]}</td><td>${applications.slice(0, 3).join('; ')}</td><td>${labels[10]}</td></tr>
      <tr><td>${labels[11]}</td><td>${labels[12]}</td><td>${labels[12]}</td></tr></tbody></table></div>
      <p>${paragraphs[4]} ${link('/news/tr413-vs-tr414-tyre-valve/', labels[13])}; ${link('/products/tyre-valves/passenger-car-light-truck-valves/', labels[14])}.</p>
      <h2>${headings[2]}</h2><p>${paragraphs[5]}</p>${dimensions}<p>${paragraphs[6]} ${link('/news/tyre-valve-sizes-dimensions/', labels[15])}.</p>
      <h2>${headings[3]}</h2><p>${paragraphs[7]}</p><ul>${applications.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>${paragraphs[8]} ${link('/products/tyre-valves/', labels[16])}; ${link('/products/tyre-valves/tr161-valve-stem/', labels[17])}.</p>
      <h2>${headings[4]}</h2><p>${paragraphs[9]} ${link('/news/tyre-valve-cores/', labels[18])}; ${link('/news/tyre-valve-caps/', labels[19])}.</p>
      <h2>${headings[5]}</h2><ol>${installation.map(x => `<li>${x}</li>`).join('')}</ol><p>${paragraphs[10]}</p>
      <h2>${headings[6]}</h2><p>${paragraphs[11]} ${link('/products/tyre-valves/', labels[20])}; ${link('/contact/', labels[21])}; ${link('/products/tyre-valves/motorcycle-bicycle-valves/', labels[22])}.</p>
      <div class="sources"><strong>${labels[23]}</strong><ul><li>${paragraphs[12]}</li><li>${paragraphs[13]}</li></ul></div>`,
  }
}

export const tr161Translations = {
  es: article([
    'Vástagos TR161: medidas, compatibilidad y guía de compra',
    'Guía de válvulas TR161 / VAMD161: construcción metálica de apriete, Φ16 × 34.5mm, orificio de llanta Φ11.5mm (.453 pulgadas), aplicaciones, instalación y compra al por mayor.',
    'Vástago metálico TR161 con tuerca hexagonal y juntas de goma', '18 de noviembre de 2026',
    ['¿Qué es un vástago TR161?', 'TR161 frente a válvulas de goma a presión', 'Medidas y componentes del TR161', 'Aplicaciones del TR161', 'Materiales, núcleos y tapones', 'Cómo instalar una válvula TR161', 'Compra de válvulas TR161 al por mayor'],
    [
      'Los vástagos TR161 son válvulas metálicas cortas de apriete para ruedas sin cámara. Esta pequeña pieza determina si una rueda de motocicleta, ATV o remolque mantiene la presión. Esta guía explica qué es el TR161, sus medidas y compatibilidad, las diferencias con las válvulas de goma y cómo comprarlo para un taller o distribuidor.',
      'El TR161 utiliza un cuerpo metálico rígido fijado mediante juntas de goma y una tuerca a través del orificio de la llanta. A diferencia del cuerpo de goma vulcanizada de una válvula a presión, este montaje proporciona un asiento firme y estanco que resiste las vibraciones de ruedas pequeñas, de altas revoluciones o todoterreno.',
      'El TR161, también identificado como VAMD161, encaja en el orificio estándar Φ11.5mm (.453 pulgadas). Sus dimensiones totales Φ16 × 34.5mm mantienen un perfil bajo. Se suministra con núcleo y tapón.',
      'Ambas familias responden a necesidades distintas. Elegir una construcción incorrecta es una causa frecuente de incompatibilidad. La tabla compara su montaje, sellado y aplicaciones.',
      'Elija TR161 cuando necesite un vástago metálico corto y rígido para el orificio de 11.5mm. Para una rueda de turismo que requiera un vástago largo, flexible y económico, elija goma a presión. Consulte también:',
      'Antes de comprar, compruebe el diámetro del orificio, la longitud y los componentes de sellado. El TR161 / VAMD161 estándar es metálico cromado de apriete; la tabla recoge modelo, dimensiones, orificio y referencias de junta, arandela, tuerca y tapón.',
      'La junta HG2, arandela RW12, tuerca NH2 y tapón GT son referencias de servicio que facilitan reponer las piezas. Las dimensiones pueden variar entre fabricantes: confirme longitud exacta, rosca y junta antes de un pedido grande. Consulte las medidas del resto de las series TR y PVR en:',
      'Su diseño corto y rígido y su orificio común de 11.5mm lo convierten en una pieza de recambio habitual para ruedas compactas sin cámara:',
      'No sustituye a una válvula para el orificio mayor de 15.9mm (.625 pulgadas) usado en algunas camionetas. Compruebe siempre el orificio antes de pedir. Las especificaciones e imágenes se encuentran en:',
      'Un TR161 de calidad emplea un cuerpo metálico cromado resistente a la corrosión y juntas de goma resistentes al aceite y a la intemperie. El núcleo retiene el aire y el tapón impide la entrada de suciedad y humedad; ambos importan tanto como el vástago. Consulte:',
      'Aunque un vástago de apriete puede reutilizarse, las juntas envejecen y se endurecen. Sustituya las juntas o la válvula completa al cambiar el neumático para evitar fugas lentas.',
      'Para distribuidores, talleres y programas OEM, el TR161 complementa las válvulas de goma, núcleos y tapones. Suministramos cajas a granel directamente de fábrica con embalaje OEM/ODM y marca privada. Combine las piezas en un envío consolidado y envíenos cantidades y precio objetivo para cotizar:',
      'Dimensiones y compatibilidad: datos industriales de válvulas de neumáticos. Confirme la longitud nominal y el dibujo del proveedor; las referencias publicadas pueden variar.',
      'Construcción, suministro de núcleo y tapón y embalaje: datos publicados de Century Auto Parts.',
    ],
    ['Motocicletas y scooters: vástago firme con espacio para frenos y llanta', 'ATV y UTV: montaje rígido frente a vibraciones y golpes', 'Cortacéspedes: perfil bajo en ruedas pequeñas', 'Karts y buggies: diseño compacto y robusto', 'Remolques náuticos y utilitarios: válvula metálica reemplazable', 'Hot rods y ruedas personalizadas: acabado metálico corto'],
    ['Desinfle el neumático, apoye la rueda con seguridad y retire la válvula antigua.', 'Limpie el orificio: elimine goma, sellante y corrosión; no lo agrande ni escarie.', 'Coloque el vástago y asiente correctamente las juntas a ambos lados del orificio.', 'Asiente y apriete la tuerca conforme a las instrucciones del fabricante, sin deformar las juntas ni apretar en exceso.', 'Coloque núcleo y tapón, infle y compruebe fugas con agua jabonosa antes de montar la rueda.'],
    [
      ['¿Qué es un vástago TR161?', 'Es una válvula metálica corta de apriete para ruedas sin cámara con orificio de 11.5mm, fijada mediante juntas y tuerca. Se utiliza en motos, ATV, cortacéspedes, karts y remolques.'],
      ['¿En qué orificio encaja?', 'En Φ11.5mm (.453 pulgadas). No sella el orificio de 15.9mm (.625 pulgadas).'],
      ['¿En qué se diferencia de TR413 y TR414?', 'TR161 es metálico y se aprieta con una tuerca; TR413 y TR414 son de goma y se instalan a presión. Comparten el diámetro de orificio, pero difieren en rigidez, longitud y aplicaciones.'],
      ['¿Qué longitud tiene?', 'El TR161 / VAMD161 indicado mide Φ16 × 34.5mm. Confirme el plano y las dimensiones exactas antes de un pedido grande.'],
      ['¿Incluye núcleo y tapón?', 'Sí. Se suministra con ambos y también pueden pedirse por separado como consumibles.'],
      ['¿Puede comprarse con marca privada?', 'Sí. Ofrecemos suministro directo de fábrica, cajas a granel y embalaje OEM/ODM o de marca privada. Envíe cantidades y precio objetivo.'],
    ],
    ['Parámetro', 'Tipo', 'Metálico de apriete', 'Goma a presión', 'Orificio', 'Longitud', 'Sellado', 'Juntas de goma y tuerca', 'Base de goma vulcanizada', 'Aplicaciones', 'Turismos y camionetas', 'Núcleo / tapón', 'Incluidos', 'Comparación TR413 / TR414', 'Válvulas para turismos y camionetas', 'Tabla de medidas', 'Gama de válvulas', 'Ficha de producto TR161', 'Guía de núcleos', 'Guía de tapones', 'Válvulas de goma TR412–TR415', 'Formulario de contacto', 'Válvulas para motos y bicicletas', 'Fuentes'],
  ]),
  de: article([
    'TR161 Ventilschäfte: Maße, Passform und Einkaufsführer',
    'TR161 / VAMD161 erklärt: Metall-Klemmventil, Φ16 × 34.5mm, Φ11.5mm (.453 Zoll) Felgenbohrung, Anwendungen für Motorräder und ATVs, Montage und Großhandelseinkauf.',
    'Metall-Klemmventil TR161 mit Sechskantmutter und Gummidichtungen', '18. November 2026',
    ['Was ist ein TR161 Ventilschaft?', 'TR161 im Vergleich zu Gummi-Snap-in-Ventilen', 'TR161 Maße und Bauteile', 'Einsatzbereiche des TR161', 'Materialien, Ventileinsätze und Kappen', 'Montage eines TR161 Klemmventils', 'TR161 Ventile in großen Mengen kaufen'],
    [
      'TR161 Ventilschäfte sind kurze Metall-Klemmventile für schlauchlose Räder. Dieses kleine Bauteil entscheidet, ob ein Motorrad-, ATV- oder Anhängerrad den Luftdruck hält. Dieser Leitfaden behandelt Bauart, Maße, Felgenbohrung, Unterschiede zu Gummiventilen und die Beschaffung für Werkstätten und Händler.',
      'Anstelle eines vulkanisierten Gummikörpers verwendet das TR161 einen starren Metallschaft. Gummidichtungen und eine Mutter befestigen ihn in der Felgenbohrung. Der feste, dichte Sitz hält den Schaft auch bei Vibrationen kleiner, schnell laufender oder im Gelände eingesetzter Räder stabil.',
      'TR161, auch als VAMD161 geführt, passt in die Standardbohrung Φ11.5mm (.453 Zoll). Mit den Gesamtmaßen Φ16 × 34.5mm baut es niedrig auf der Felge. Ventileinsatz und Kappe gehören zum Lieferumfang.',
      'Die beiden Ventilfamilien erfüllen unterschiedliche Aufgaben. Eine falsche Bauart ist eine häufige Ursache für Montageprobleme. Die Tabelle vergleicht Befestigung, Abdichtung und Einsatzbereiche.',
      'Wählen Sie TR161 für einen kurzen, starren Metallschaft an einer 11.5mm-Bohrung. Für ein normales Pkw-Rad mit langem, flexiblem und preisgünstigem Schaft eignet sich ein Gummi-Snap-in-Ventil. Weitere Informationen:',
      'Prüfen Sie vor der Bestellung Bohrungsdurchmesser, Länge und Dichtungsteile. Das Standardmodell TR161 / VAMD161 ist ein verchromtes Metall-Klemmventil. Die Tabelle nennt Modell, Maße, Bohrung und die Teilenummern der Befestigung.',
      'Dichtung HG2, Unterlegscheibe RW12, Mutter NH2 und Kappe GT sind Servicebauteile und erleichtern die Ersatzteilbeschaffung. Maße können sich zwischen Herstellern unterscheiden: Bestätigen Sie Länge, Gewinde und Dichtung vor einer Großbestellung. Maße weiterer TR- und PVR-Ventile finden Sie hier:',
      'Die kurze, starre Bauform und die verbreitete 11.5mm-Bohrung machen das TR161 zu einem üblichen Ersatzteil für kompakte schlauchlose Räder:',
      'Es ersetzt keine Ventile für die größere 15.9mm (.625 Zoll) Bohrung einiger leichter Nutzfahrzeuge. Prüfen Sie die Bohrung vor jeder Bestellung. Technische Daten, Bilder und Bestelldetails:',
      'Ein hochwertiges TR161 besitzt einen korrosionsbeständigen verchromten Metallkörper und öl- sowie wetterbeständige Gummidichtungen. Der Ventileinsatz hält die Luft zurück, die Kappe schützt vor Schmutz und Feuchtigkeit. Beide sind ebenso wichtig wie der Schaft. Weitere Hinweise:',
      'Ein Klemmventil lässt sich grundsätzlich wiederverwenden, doch Gummidichtungen altern und verhärten. Ersetzen Sie beim Reifenwechsel die Dichtungen oder das gesamte Ventil, um schleichenden Druckverlust zu vermeiden.',
      'Für Händler, Werkstätten und OEM-Programme ergänzt TR161 Gummi-Snap-in-Ventile, Einsätze und Kappen. Wir liefern direkt ab Werk in Großkartons mit OEM/ODM- und Eigenmarkenverpackung. Konsolidierte Sendungen können mehrere Ventilarten kombinieren. Senden Sie Menge und Zielpreis für ein Angebot:',
      'Maße und Felgenbohrung: branchenübliche Reifenventildaten. Bestätigen Sie die Nennlänge anhand der Lieferantenzeichnung; veröffentlichte Angaben können variieren.',
      'Bauart, Lieferung von Einsatz und Kappe sowie Verpackung: veröffentlichte Produktdaten von Century Auto Parts.',
    ],
    ['Motorräder und Roller: fester Schaft mit Freiraum zu Bremsen und Felge', 'ATVs und UTVs: starre Befestigung bei Vibration und Geländestößen', 'Rasenmäher und Aufsitzmäher: niedrige Bauhöhe an kleinen Rädern', 'Go-Karts und Buggys: kompakt und robust', 'Boots- und Nutzanhänger: austauschbares Metallventil', 'Hot Rods und Sonderräder: kurze Metallausführung'],
    ['Reifen vollständig entlüften, Rad sicher abstützen und altes Ventil entfernen.', 'Bohrung von Gummi, Dichtmittel und Korrosion reinigen; nicht aufweiten oder aufreiben.', 'Neuen Schaft einsetzen und die Gummidichtungen auf beiden Seiten richtig positionieren.', 'Mutter nach Herstellervorgabe anziehen, ohne Dichtungen zu verformen oder zu überziehen.', 'Einsatz und Kappe montieren, aufpumpen und vor der Radmontage mit Seifenwasser auf Undichtigkeiten prüfen.'],
    [
      ['Was ist ein TR161 Ventil?', 'Ein kurzes Metall-Klemmventil für schlauchlose Räder mit 11.5mm-Bohrung, befestigt mit Dichtungen und Mutter. Häufig an Motorrädern, ATVs, Rasenmähern, Karts und Anhängern.'],
      ['Welche Felgenbohrung passt?', 'Φ11.5mm (.453 Zoll). Die größere 15.9mm (.625 Zoll) Bohrung wird damit nicht abgedichtet.'],
      ['Wie unterscheidet es sich von TR413 und TR414?', 'TR161 wird als Metallschaft verschraubt; TR413 und TR414 sind Gummi-Snap-in-Ventile. Der Bohrungsdurchmesser ist gleich, Länge, Steifigkeit und Anwendung unterscheiden sich.'],
      ['Wie lang ist es?', 'Die angegebene Ausführung TR161 / VAMD161 misst Φ16 × 34.5mm. Bestätigen Sie die genauen Maße vor einer Großbestellung.'],
      ['Sind Einsatz und Kappe enthalten?', 'Ja. Beide sind montiert enthalten und als separate Verbrauchsteile erhältlich.'],
      ['Ist Eigenmarkenverpackung möglich?', 'Ja. Wir liefern direkt ab Werk in Großkartons mit OEM/ODM- und Eigenmarkenoptionen. Senden Sie Menge und Zielpreis.'],
    ],
    ['Merkmal', 'Bauart', 'Metall-Klemmventil', 'Gummi-Snap-in', 'Felgenbohrung', 'Länge', 'Abdichtung', 'Gummidichtungen und Mutter', 'Vulkanisierter Gummifuß', 'Anwendung', 'Pkw und leichte Nutzfahrzeuge', 'Einsatz / Kappe', 'Enthalten', 'TR413 / TR414 Vergleich', 'Pkw- und Transporterventile', 'Maßtabelle', 'Ventilsortiment', 'TR161 Produktseite', 'Ventileinsatz-Leitfaden', 'Ventilkappen-Leitfaden', 'TR412–TR415 Gummiventile', 'Kontaktformular', 'Motorrad- und Fahrradventile', 'Quellen'],
  ]),
  pt: article([
    'Válvulas TR161: medidas, compatibilidade e guia de compra',
    'Guia TR161 / VAMD161: válvula metálica de aperto, Φ16 × 34.5mm, furo Φ11.5mm (.453 polegadas), aplicações em motos e ATVs, montagem e compra por grosso.',
    'Válvula metálica TR161 com porca sextavada e vedantes de borracha', '18 de novembro de 2026',
    ['O que é uma válvula TR161?', 'TR161 e válvulas de borracha de encaixe', 'Medidas e componentes do TR161', 'Aplicações do TR161', 'Materiais, núcleos e tampas', 'Como montar uma válvula TR161', 'Comprar válvulas TR161 por grosso'],
    [
      'As válvulas TR161 são hastes metálicas curtas de aperto para rodas sem câmara. Esta pequena peça determina se uma roda de moto, ATV ou reboque mantém a pressão. Este guia explica a construção, as medidas, o furo de jante, as diferenças face à borracha e a compra para oficinas ou distribuidores.',
      'Em vez de um corpo de borracha vulcanizada, o TR161 utiliza uma haste metálica rígida, fixada no furo da jante por vedantes de borracha e uma porca. A montagem firme e estanque mantém a haste estável sob vibração, uma vantagem em rodas pequenas, rápidas ou de utilização fora de estrada.',
      'O TR161, também identificado como VAMD161, encaixa no furo padrão Φ11.5mm (.453 polegadas). As dimensões totais Φ16 × 34.5mm dão-lhe um perfil baixo. É fornecido com núcleo e tampa.',
      'As duas famílias resolvem necessidades diferentes. Escolher a construção errada é uma causa frequente de incompatibilidade. A tabela compara montagem, vedação e utilização.',
      'Escolha TR161 para uma haste metálica curta e rígida num furo de 11.5mm. Para uma roda de automóvel que precise de uma haste longa, flexível e económica, escolha borracha de encaixe. Consulte:',
      'Antes de comprar, confirme o diâmetro do furo, o comprimento e as peças de vedação. O TR161 / VAMD161 padrão é metálico cromado de aperto. A tabela indica modelo, dimensões, furo e referências de fixação.',
      'O vedante HG2, a anilha RW12, a porca NH2 e a tampa GT são peças de manutenção que facilitam a reposição. As medidas variam entre fabricantes: confirme comprimento, rosca e vedante antes de encomendas grandes. Consulte também as medidas TR e PVR:',
      'O formato curto e rígido e o furo comum de 11.5mm fazem do TR161 uma peça de substituição habitual em rodas compactas sem câmara:',
      'Não substitui válvulas para o furo maior de 15.9mm (.625 polegadas) utilizado em alguns veículos comerciais ligeiros. Verifique o furo antes de encomendar. Especificações, imagens e detalhes:',
      'Um TR161 de qualidade utiliza um corpo metálico cromado resistente à corrosão e vedantes de borracha resistentes ao óleo e ao clima. O núcleo retém o ar e a tampa impede a entrada de sujidade e humidade; ambos são tão importantes como a haste. Consulte:',
      'Uma válvula de aperto pode ser reutilizada em princípio, mas os vedantes envelhecem e endurecem. Substitua os vedantes ou a válvula completa ao montar um pneu novo para evitar fugas lentas.',
      'Para distribuidores, oficinas e programas OEM, o TR161 complementa válvulas de borracha, núcleos e tampas. Fornecemos diretamente de fábrica em caixas a granel com embalagem OEM/ODM e marca própria. Consolide vários tipos de peças num envio e envie quantidades e preço-alvo para cotação:',
      'Dimensões e compatibilidade: dados industriais de válvulas de pneus. Confirme o comprimento nominal e o desenho do fornecedor; as referências publicadas podem variar.',
      'Construção, fornecimento de núcleo e tampa e embalagem: dados de produto publicados pela Century Auto Parts.',
    ],
    ['Motos e scooters: haste firme com espaço para travões e jante', 'ATVs e UTVs: montagem rígida sob vibração e impactos', 'Corta-relvas: perfil baixo em rodas pequenas', 'Karts e buggies: compacta e robusta', 'Reboques náuticos e utilitários: válvula metálica substituível', 'Hot rods e rodas personalizadas: acabamento metálico curto'],
    ['Esvazie o pneu, apoie a roda em segurança e retire a válvula antiga.', 'Limpe borracha, selante e corrosão do furo; nunca o alargue ou escarie.', 'Monte a haste com os vedantes corretamente assentados de ambos os lados.', 'Aperte a porca segundo as instruções do fabricante, sem deformar vedantes nem apertar em excesso.', 'Monte núcleo e tampa, encha e teste fugas com água e sabão antes de instalar a roda.'],
    [
      ['O que é uma válvula TR161?', 'É uma válvula metálica curta de aperto para rodas sem câmara com furo de 11.5mm, fixada por vedantes e porca. É comum em motos, ATVs, corta-relvas, karts e reboques.'],
      ['Que furo de jante utiliza?', 'Φ11.5mm (.453 polegadas). Não veda o furo maior de 15.9mm (.625 polegadas).'],
      ['Qual é a diferença para TR413 e TR414?', 'TR161 é metálica e fixada por porca; TR413 e TR414 são de borracha de encaixe. Partilham o diâmetro do furo, mas diferem em comprimento, rigidez e utilização.'],
      ['Qual é o comprimento?', 'A versão TR161 / VAMD161 indicada mede Φ16 × 34.5mm. Confirme as dimensões exatas antes de encomendar em quantidade.'],
      ['Inclui núcleo e tampa?', 'Sim. Ambos são fornecidos montados e podem ser adquiridos separadamente como consumíveis.'],
      ['Posso encomendar com marca própria?', 'Sim. Fornecemos diretamente de fábrica, a granel, com opções OEM/ODM e marca própria. Envie quantidades e preço-alvo.'],
    ],
    ['Parâmetro', 'Tipo', 'Metálica de aperto', 'Borracha de encaixe', 'Furo de jante', 'Comprimento', 'Vedação', 'Vedantes e porca', 'Base de borracha vulcanizada', 'Aplicações', 'Automóveis e comerciais ligeiros', 'Núcleo / tampa', 'Incluídos', 'Comparação TR413 / TR414', 'Válvulas para automóveis e comerciais ligeiros', 'Tabela de medidas', 'Gama de válvulas', 'Página de produto TR161', 'Guia de núcleos', 'Guia de tampas', 'Válvulas de borracha TR412–TR415', 'Formulário de contacto', 'Válvulas para motos e bicicletas', 'Fontes'],
  ]),
  ru: article([
    'Вентили TR161: размеры, совместимость и руководство по закупке',
    'TR161 / VAMD161: металлический зажимной вентиль Φ16 × 34.5mm для отверстия Φ11.5mm (.453 дюйма), применение на мотоциклах и ATV, монтаж и оптовая закупка.',
    'Металлический вентиль TR161 с шестигранной гайкой и резиновыми уплотнениями', '18 ноября 2026',
    ['Что такое вентиль TR161?', 'TR161 и резиновые вставные вентили', 'Размеры и детали TR161', 'Где применяются вентили TR161', 'Материалы, золотники и колпачки', 'Как установить зажимной вентиль TR161', 'Оптовая закупка вентилей TR161'],
    [
      'TR161 — короткий металлический зажимной вентиль для бескамерных колёс. От этой небольшой детали зависит удержание давления в колесе мотоцикла, ATV или прицепа. Руководство описывает конструкцию, размеры, совместимость с диском, отличия от резиновых вентилей и закупку для мастерской или дистрибьютора.',
      'Вместо вулканизированного резинового корпуса TR161 использует жёсткий металлический стержень, закрепляемый в отверстии диска резиновыми уплотнениями и гайкой. Такая посадка обеспечивает герметичность и устойчивость к вибрациям небольших, быстро вращающихся и внедорожных колёс.',
      'TR161, также обозначаемый VAMD161, подходит для стандартного отверстия Φ11.5mm (.453 дюйма). Габариты Φ16 × 34.5mm обеспечивают низкий профиль. Каждый вентиль поставляется с золотником и колпачком.',
      'Две группы вентилей предназначены для разных задач. Неправильный выбор конструкции часто вызывает проблемы при монтаже. Таблица сравнивает крепление, уплотнение и применение.',
      'Выбирайте TR161, когда нужен короткий жёсткий металлический вентиль для отверстия 11.5mm. Для обычного автомобильного колеса с длинным, гибким и недорогим вентилем подходит резиновый вставной вариант. См. также:',
      'Перед покупкой проверьте диаметр отверстия, длину и уплотнительные детали. Стандартный TR161 / VAMD161 — хромированный металлический зажимной вентиль. В таблице указаны модель, размеры, отверстие и обозначения крепёжных деталей.',
      'Уплотнение HG2, шайба RW12, гайка NH2 и колпачок GT упрощают подбор запасных частей. Размеры разных изготовителей могут отличаться: перед крупным заказом подтвердите длину, резьбу и уплотнение. Размеры остальных серий TR и PVR приведены здесь:',
      'Короткая жёсткая конструкция и распространённое отверстие 11.5mm делают TR161 популярной заменой для компактных бескамерных колёс:',
      'Он не заменяет вентили для большего отверстия 15.9mm (.625 дюйма), используемого на некоторых лёгких грузовиках. Всегда проверяйте диаметр перед заказом. Спецификации, изображения и сведения о заказе:',
      'Качественный TR161 имеет коррозионностойкий хромированный металлический корпус и масло- и атмосферостойкие резиновые уплотнения. Золотник удерживает воздух, колпачок защищает от грязи и влаги. Они так же важны, как сам корпус. Подробнее:',
      'Зажимной вентиль в принципе можно использовать повторно, но резиновые уплотнения стареют и твердеют. При замене шины меняйте уплотнения или вентиль целиком, чтобы избежать медленной утечки.',
      'Для дистрибьюторов, мастерских и OEM-программ TR161 дополняет резиновые вентили, золотники и колпачки. Мы поставляем его напрямую с завода в оптовых коробках с упаковкой OEM/ODM и под собственной маркой. Объединяйте разные детали в одной поставке и направляйте количество и целевую цену для расчёта:',
      'Размеры и совместимость: отраслевые данные по шинным вентилям. Подтверждайте номинальную длину по чертежу поставщика; опубликованные значения могут отличаться.',
      'Конструкция, комплектация золотником и колпачком, упаковка: опубликованные данные Century Auto Parts.',
    ],
    ['Мотоциклы и скутеры: жёсткий стержень с зазором до тормозов и диска', 'ATV и UTV: жёсткое крепление при вибрации и ударах', 'Газонокосилки: низкий профиль на небольших колёсах', 'Карты и багги: компактная прочная конструкция', 'Лодочные и хозяйственные прицепы: сменный металлический вентиль', 'Хот-роды и нестандартные колёса: короткий металлический корпус'],
    ['Полностью спустите шину, безопасно подоприте колесо и снимите старый вентиль.', 'Удалите остатки резины, герметика и коррозию; не расширяйте и не рассверливайте отверстие.', 'Установите новый вентиль, правильно разместив уплотнения с обеих сторон отверстия.', 'Затяните гайку по инструкции изготовителя без деформации уплотнений и чрезмерного усилия.', 'Установите золотник и колпачок, накачайте шину и проверьте утечки мыльной водой до установки колеса.'],
    [
      ['Что такое вентиль TR161?', 'Короткий металлический зажимной вентиль для бескамерных колёс с отверстием 11.5mm, закрепляемый уплотнениями и гайкой. Применяется на мотоциклах, ATV, газонокосилках, картах и прицепах.'],
      ['Для какого отверстия он подходит?', 'Для Φ11.5mm (.453 дюйма). Большее отверстие 15.9mm (.625 дюйма) он не герметизирует.'],
      ['Чем он отличается от TR413 и TR414?', 'TR161 металлический и крепится гайкой; TR413 и TR414 резиновые вставные. Диаметр отверстия одинаков, но длина, жёсткость и применение различаются.'],
      ['Какова длина TR161?', 'Указанная версия TR161 / VAMD161 имеет размеры Φ16 × 34.5mm. Перед крупным заказом подтвердите точные размеры.'],
      ['Входят ли золотник и колпачок?', 'Да, оба установлены в комплекте и доступны отдельно как расходные детали.'],
      ['Можно ли заказать со своей маркой?', 'Да. Доступны прямые заводские поставки, оптовые коробки и упаковка OEM/ODM под собственной маркой. Направьте количество и целевую цену.'],
    ],
    ['Параметр', 'Тип', 'Металлический зажимной', 'Резиновый вставной', 'Отверстие диска', 'Длина', 'Уплотнение', 'Резиновые уплотнения и гайка', 'Вулканизированное резиновое основание', 'Применение', 'Легковые и лёгкие грузовые автомобили', 'Золотник / колпачок', 'В комплекте', 'Сравнение TR413 / TR414', 'Вентили для легковых и лёгких грузовых автомобилей', 'Таблица размеров', 'Ассортимент вентилей', 'Страница TR161', 'Руководство по золотникам', 'Руководство по колпачкам', 'Резиновые вентили TR412–TR415', 'Контактная форма', 'Вентили для мотоциклов и велосипедов', 'Источники'],
  ]),
  ar: article([
    'صمامات TR161: المقاسات والتوافق ودليل الشراء',
    'دليل TR161 / VAMD161: صمام معدني مثبت بصامولة، Φ16 × 34.5mm، فتحة جنط Φ11.5mm (.453 بوصة)، تطبيقات الدراجات وATV والتركيب والشراء بالجملة.',
    'صمام TR161 معدني بصامولة سداسية وحلقات إحكام مطاطية', '18 نوفمبر 2026',
    ['ما هو صمام TR161؟', 'مقارنة TR161 بصمامات المطاط سريعة التركيب', 'مقاسات TR161 ومكوناته', 'استخدامات صمامات TR161', 'المواد وقلوب الصمامات والأغطية', 'كيفية تركيب صمام TR161', 'شراء صمامات TR161 بالجملة'],
    [
      'صمامات TR161 هي صمامات معدنية قصيرة مثبتة بصامولة للعجلات دون أنبوب داخلي. هذه القطعة الصغيرة تحدد قدرة عجلة الدراجة النارية أو مركبة ATV أو المقطورة على الاحتفاظ بالهواء. يشرح هذا الدليل البناء والمقاسات والتوافق مع فتحة الجنط والفرق عن المطاط وشراء الكميات للورش والموزعين.',
      'بدلاً من الجسم المطاطي المفلكن، يستخدم TR161 ساقاً معدنية صلبة تثبت عبر فتحة الجنط بحلقات إحكام مطاطية وصامولة. يوفر هذا البناء مقعداً ثابتاً محكماً ويبقي الساق مستقرة تحت اهتزاز العجلات الصغيرة والسريعة أو المستخدمة خارج الطرق.',
      'يناسب TR161، المعروف أيضاً باسم VAMD161، الفتحة القياسية Φ11.5mm (.453 بوصة). أبعاده الإجمالية Φ16 × 34.5mm تمنحه ارتفاعاً منخفضاً على الجنط. يورد كل صمام مع القلب والغطاء.',
      'تؤدي عائلتا الصمامات وظائف مختلفة. اختيار البناء الخاطئ من أسباب عدم التوافق الشائعة. يقارن الجدول طريقة التثبيت والإحكام والاستخدام.',
      'اختر TR161 عندما تحتاج ساقاً معدنية قصيرة وصلبة لفتحة 11.5mm. أما عجلة السيارة القياسية التي تحتاج ساقاً طويلة ومرنة واقتصادية فتناسبها الصمامات المطاطية سريعة التركيب. راجع:',
      'تحقق قبل الشراء من قطر الفتحة والطول وقطع الإحكام. الإصدار القياسي TR161 / VAMD161 صمام معدني كرومي مثبت بصامولة. يعرض الجدول الموديل والأبعاد والفتحة ومراجع قطع التثبيت.',
      'حلقة HG2 والوردة RW12 والصامولة NH2 والغطاء GT قطع خدمة تسهل توفير البدائل. قد تختلف الأبعاد بين المصنعين، لذا أكد الطول والقلاوظ وحلقة الإحكام قبل الطلب الكبير. مقاسات بقية سلسلتي TR وPVR متاحة في:',
      'يجعل الشكل القصير والصلب وفتحة 11.5mm الشائعة من TR161 بديلاً معتاداً للعجلات الصغيرة دون أنبوب:',
      'لا يحل محل صمامات الفتحة الأكبر 15.9mm (.625 بوصة) المستخدمة في بعض الشاحنات الخفيفة. تحقق دائماً من قطر الفتحة قبل الطلب. المواصفات والصور وتفاصيل الطلب متاحة هنا:',
      'يستخدم TR161 الجيد جسماً معدنياً مطلياً بالكروم لمقاومة التآكل وحلقات مطاطية مقاومة للزيت والطقس. يحتفظ القلب بالهواء ويمنع الغطاء دخول الأوساخ والرطوبة؛ وكلاهما مهم بقدر أهمية الساق. راجع:',
      'يمكن إعادة استخدام الصمام المثبت بصامولة من حيث المبدأ، لكن الحلقات المطاطية تتقادم وتتصلب. استبدل الحلقات أو الصمام كاملاً عند تركيب إطار جديد لتجنب التسرب البطيء.',
      'للموزعين والورش وبرامج OEM، يكمل TR161 الصمامات المطاطية والقلوب والأغطية. نورده مباشرة من المصنع في كراتين جملة مع تغليف OEM/ODM وعلامة خاصة. اجمع عدة أنواع في شحنة واحدة وأرسل الكميات والسعر المستهدف للحصول على عرض:',
      'الأبعاد والتوافق: بيانات صناعة صمامات الإطارات. أكد الطول الاسمي وفق رسم المورد؛ فقد تختلف القيم المنشورة.',
      'البناء وتوريد القلب والغطاء والتغليف: بيانات المنتج المنشورة لدى Century Auto Parts.',
    ],
    ['الدراجات النارية والسكوترات: ساق ثابتة تترك مسافة لأجزاء الفرامل والجنط', 'مركبات ATV وUTV: تثبيت صلب أمام الاهتزاز والصدمات', 'جزازات العشب: ارتفاع منخفض للعجلات الصغيرة', 'مركبات الكارت والباغي: شكل صغير ومتين', 'مقطورات القوارب والاستخدامات العامة: صمام معدني قابل للاستبدال', 'السيارات المعدلة والعجلات الخاصة: تشطيب معدني قصير'],
    ['أفرغ الإطار تماماً وثبت العجلة بأمان ثم أزل الصمام القديم.', 'نظف فتحة الجنط من المطاط القديم ومانع التسرب والتآكل؛ لا توسعها ولا تعاود ثقبها.', 'ركب الساق الجديدة مع وضع حلقات الإحكام بشكل صحيح على جانبي الفتحة.', 'شد الصامولة وفق تعليمات المصنع دون تشويه الحلقات أو الإفراط في الشد.', 'ركب القلب والغطاء وانفخ الإطار واختبر التسرب بالماء والصابون قبل تركيب العجلة.'],
    [
      ['ما هو صمام TR161؟', 'صمام معدني قصير مثبت بصامولة للعجلات دون أنبوب بفتحة 11.5mm، ويثبت بحلقات إحكام وصامولة. يستخدم في الدراجات وATV والجزازات والكارت والمقطورات.'],
      ['ما فتحة الجنط المناسبة؟', 'Φ11.5mm (.453 بوصة). لا يحكم الفتحة الأكبر 15.9mm (.625 بوصة).'],
      ['ما الفرق عن TR413 وTR414؟', 'TR161 معدني يثبت بصامولة؛ أما TR413 وTR414 فمطاطيان سريعَا التركيب. يتشاركان قطر الفتحة لكن يختلفان في الطول والصلابة والاستخدام.'],
      ['ما طول TR161؟', 'أبعاد الإصدار المشار إليه TR161 / VAMD161 هي Φ16 × 34.5mm. أكد الأبعاد الدقيقة قبل طلب كميات كبيرة.'],
      ['هل يورد مع القلب والغطاء؟', 'نعم، كلاهما مركب ومتاح أيضاً منفصلاً كقطع استهلاكية.'],
      ['هل يمكن الشراء بعلامتي الخاصة؟', 'نعم، يتاح التوريد المباشر من المصنع وكراتين الجملة وتغليف OEM/ODM والعلامة الخاصة. أرسل الكميات والسعر المستهدف.'],
    ],
    ['المعيار', 'النوع', 'معدني مثبت بصامولة', 'مطاطي سريع التركيب', 'فتحة الجنط', 'الطول', 'الإحكام', 'حلقات مطاطية وصامولة', 'قاعدة مطاط مفلكن', 'الاستخدام', 'سيارات الركوب والشاحنات الخفيفة', 'القلب / الغطاء', 'مشمولان', 'مقارنة TR413 وTR414', 'صمامات سيارات الركوب والشاحنات الخفيفة', 'جدول المقاسات', 'مجموعة الصمامات', 'صفحة منتج TR161', 'دليل قلوب الصمامات', 'دليل الأغطية', 'صمامات TR412–TR415 المطاطية', 'نموذج الاتصال', 'صمامات الدراجات النارية والهوائية', 'المصادر'],
  ]),
}
