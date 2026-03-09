export interface FinancialLineItem {
  id: string;
  name: string;
  value: number;
  isHeader?: boolean;
  isTotal?: boolean;
  level?: number; // 0 para headers, 1 para items normales, 2 para desgloses
  definition: string;
  realWorldExample: string;
  interconnections: string;
  derivedMetrics: string;
}

export interface CompanyData {
  incomeStatement: FinancialLineItem[];
  balanceSheet: FinancialLineItem[];
  cashFlow: FinancialLineItem[];
}

export const standardCompanyData: CompanyData = {
  incomeStatement: [
    {
      id: "header_rev", name: "Ingresos Operativos (Revenues / Sales)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "rev_products", name: "Ingresos por Venta de Productos", value: 80000, level: 1,
      definition: "Ingresos generados por la venta directa de bienes físicos.",
      realWorldExample: "Venta de iPhones o Macs en Apple Stores.",
      interconnections: "Suma a Ventas Netas. Aumenta Cuentas por Cobrar o Efectivo en Balance.",
      derivedMetrics: "Crecimiento de Ventas de Producto YoY."
    },
    {
      id: "rev_services", name: "Ingresos por Servicios / Suscripciones", value: 25000, level: 1,
      definition: "Ingresos recurrentes por prestar servicios o licencias en lugar de bienes físicos.",
      realWorldExample: "Suscripciones de Apple Music, iCloud o licencias de Office 365.",
      interconnections: "Suma a Ventas Netas. Suele tener márgenes brutos muy superiores (70%+) comparado a producto (30%).",
      derivedMetrics: "ARR (Annual Recurring Revenue), MRR."
    },
    {
      id: "rev_returns", name: "Menos: Devoluciones y Descuentos", value: -5000, level: 1,
      definition: "Dinero devuelto a los clientes por mercancía dañada o cancelaciones, más rebajas en el precio listado.",
      realWorldExample: "Clientes devolviendo ordenadores defectuosos durante el Black Friday.",
      interconnections: "Contra-ingreso. Deduce de los ingresos brutos.",
      derivedMetrics: "Return Rate."
    },
    {
      id: "net_sales", name: "Ventas Netas (Net Sales)", value: 100000, isTotal: true, level: 0,
      definition: "El verdadero 'Top Line'. Total de ventas de productos y servicios menos devoluciones.",
      realWorldExample: "Los $383,000 millones que Apple reporta como su primer número oficial de volumen de negocio anual.",
      interconnections: "El punto de partida de la rentabilidad.",
      derivedMetrics: "Revenue Growth, Múltiplo EV/Sales."
    },
    {
      id: "header_cogs", name: "Costo de los Bienes Vendidos (COGS / Cost of Sales)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "cogs_materials", name: "Materias Primas y Consumibles", value: 30000, level: 1,
      definition: "Coste de adquirir los materiales físicos que componen el producto.",
      realWorldExample: "El titanio de la carcasa, los chips de silicio y cristales Gorilla Glass.",
      interconnections: "Su consumo baja el Inventario de Materias Primas en el Balance.",
      derivedMetrics: "Cost of Materials % of Sales."
    },
    {
      id: "cogs_labor", name: "Mano de Obra Directa y Overhead", value: 8000, level: 1,
      definition: "Sueldos de operarios de fábrica o el pago a ensambladores subcontratados.",
      realWorldExample: "Facturas pagadas a Foxconn para ensamblar físicamente todos los componentes.",
      interconnections: "Su aumento drena efectivo y baja rentabilidad rápidamente en picos de inflación.",
      derivedMetrics: ""
    },
    {
      id: "cogs_write_downs", name: "Cargos por Deterioro de Inventario", value: 2000, level: 1,
      definition: "Pérdida reconocida porque material almacenado se volvió obsoleto o su precio de venta esperado cayó bajo el coste.",
      realWorldExample: "Tener 1 millón de chips de versión antigua que ya nadie quiere para los nuevos ordenadores.",
      interconnections: "Es un gasto contable (no efectivo) que baja el valor del Inventario en el Balance sin que salga dinero del banco hoy.",
      derivedMetrics: ""
    },
    {
      id: "gross_profit", name: "Ganancia Bruta (Gross Profit)", value: 60000, isTotal: true, level: 0,
      definition: "Beneficio directo que la empresa retiene después de incurrir en los costes Puros de Producción.",
      realWorldExample: "Para vender software a $100, el servidor AWS te costó $10. Tienes $90 de Ganancia Bruta (Margen 90%).",
      interconnections: "Cifra crítica para saber si el 'core' del producto es viable antes de pagar oficinas administrativas.",
      derivedMetrics: "Margen Bruto (Gross Margin %). En Software suele ser >80%, en Retail ~25%."
    },
    {
      id: "header_opex", name: "Gastos Operativos (OPEX)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "opex_sga", name: "Ventas, Generales y Administrativos (SG&A)", value: 12000, level: 1,
      definition: "El coste de echar a andar 'la oficina', vender y marketing corporativo.",
      realWorldExample: "Salarios del equipo de publicidad, abogados, comisiones de los vendedores y alquileres de oficinas.",
      interconnections: "A menudo contiene Compensación Basada en Acciones (SBC) que se sumará en el Cash Flow Ops.",
      derivedMetrics: "SG&A as % of Revenue."
    },
    {
      id: "opex_rnd", name: "Investigación y Desarrollo (R&D)", value: 10000, level: 1,
      definition: "Dinero gastado en intentar crear o mejorar productos futuros, sin garantía de éxito.",
      realWorldExample: "Los miles de millones quemados en diseñar el 'Apple Car' o las gafas Vision Pro.",
      interconnections: "Baja la rentabilidad hoy para garantizar rentabilidad en 10 años. Si se 'capitaliza', iría a Balance como Intangible.",
      derivedMetrics: "R&D Intensity (R&D / Sales)."
    },
    {
      id: "opex_da_unallocated", name: "Depreciación y Amortización (Si no en COGS)", value: 2000, level: 1,
      definition: "El desgaste contable de los edificios, patentes de oficinas y equipamiento que no está directamente en la fábrica.",
      realWorldExample: "La depreciación paulatina de los muebles de la central corporativa ('Apple Park').",
      interconnections: "Se suma íntegramente de nuevo en el CFO porque no representa cheque firmado a nadie este año.",
      derivedMetrics: ""
    },
    {
      id: "opex_restructuring", name: "Cargos por Reestructuración / Deterioro", value: 1000, level: 1,
      definition: "Costes 'one-off' de reorganizar la empresa, despidos masivos o cerrar divisiones.",
      realWorldExample: "Severance packages (indemnizaciones) al despedir al 10% de la plantilla global de Meta / Facebook.",
      interconnections: "Los analistas se fijan mucho en esto y a menudo lo ignoran al mirar la ganancia 'Normalizada'.",
      derivedMetrics: ""
    },
    {
      id: "ebit", name: "Beneficio Operativo o EBIT (Operating Income)", value: 35000, isTotal: true, level: 0,
      definition: "La verdadera ganancia de las operaciones del negocio (Ganancia Bruta - OPEX).",
      realWorldExample: "La métrica fundamental para ver qué tan bueno es Amazon manejando logística + e-commerce.",
      interconnections: "De aquí partimos para analizar la estructura de deuda e impuestos.",
      derivedMetrics: "Operating Margin %, EBIT Margin, ROIC."
    },
    {
      id: "header_below_line", name: "Partidas No Operativas (Below the Line)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "interest_income", name: "Ingresos por Intereses", value: 1500, level: 1,
      definition: "Rendimientos obtenidos de mantener exceso de efectivo temporal en cuentas del banco o tesoros a corto plazo.",
      realWorldExample: "Apple obteniendo un 5% sobre los $50 Billones que tiene en Letras del Tesoro en lugar de activos operacionales.",
      interconnections: "Suma al resultado EBT. Indica tesorería ociosa.",
      derivedMetrics: ""
    },
    {
      id: "interest_expense", name: "Gastos por Intereses", value: -3000, level: 1,
      definition: "El coste del cupón de la deuda. Lo pagado por los bonos o líneas bancarias emitidas.",
      realWorldExample: "El pago de interés por mantener bonos corporativos vigentes emitidos para hacer recompra de acciones.",
      interconnections: "Si este gasto excede sustancialmente el EBIT reiteradamente, la empresa entrará en bancarrota (Default).",
      derivedMetrics: "Coverage Ratio (EBIT / Interest Expense)."
    },
    {
      id: "fx_others", name: "Ganancias/(Pérdidas) por Divisas y Ventas Inversión", value: 500, level: 1,
      definition: "Oscilaciones del valor del Yen ante el Dólar o el beneficio suelto por vender un bloque minoritario de acciones de otra startup.",
      realWorldExample: "Nike reportando beneficios ligeramente mejores porque el Dólar se debilitó, haciendo que las ventas en Europa valgan más al repatriarlas.",
      interconnections: "Puro 'ruido' contable no recurrente que los banqueros suelen limpiar al normalizar números.",
      derivedMetrics: ""
    },
    {
      id: "ebt", name: "Beneficio Antes de Impuestos (EBT)", value: 34000, isTotal: true, level: 0,
      definition: "El total sujeto a gravamen fiscal estatal y federal.",
      realWorldExample: "La cifra que reportarás a la Hacienda/IRS.",
      interconnections: "El 'tax rate' efectivo de la compañía se calcula como Gasto Impuestos / EBT.",
      derivedMetrics: "EBT Margin."
    },
    {
      id: "tax_expense", name: "Gasto por Impuesto sobre la Renta", value: -6800, level: 1,
      definition: "La provisión general de impuestos tanto corrientes (a pagar ya) como diferidos (a pagar más adelante).",
      realWorldExample: "La cuota del 21% de Corporate Tax statutory de US en promedio, ajustada por subsidiarias en Irlanda.",
      interconnections: "Si una empresa tiene pérdidas en años anteriores (NOLs), puede usar escudos fiscales y pagar 0$ aquí.",
      derivedMetrics: "Effective Tax Rate (Tax Expense / EBT)."
    },
    {
      id: "discontinued_ops", name: "Ganancia de Ops. Discontinuadas", value: -200, level: 1,
      definition: "El efecto neto de impuestos de un bloque del negocio que se cerró o se vendió.",
      realWorldExample: "Si Disney vendiese ESPN, los beneficios residuales del cierre de ESPN del año irían aislados aquí para no 'ensuciar' el P&L actual.",
      interconnections: "No usar esta línea para predecir el futuro (es del pasado cerrado).",
      derivedMetrics: ""
    },
    {
      id: "net_income", name: "Beneficio Neto (Bottom Line)", value: 27000, isTotal: true, level: 0,
      definition: "La última línea, el resultado final para los accionistas totales de la empresa.",
      realWorldExample: "Esta cifra define el titular del periódico ('Earnings beat expectations por 0.5B$ en Q4').",
      interconnections: "VIAJA AL BALANCE: Retained Earnings y AL CASH FLOW: Línea de inicio CFO.",
      derivedMetrics: "Net Profit Margin."
    },
    {
      id: "header_share_metrics", name: "Métricas por Acción (Per Share Data)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "eps_basic", name: "Beneficio Por Acción Básico (Basic EPS)", value: 2.70, level: 1,
      definition: "Beneficio Neto / Número actual de acciones en la bolsa.",
      realWorldExample: "Pesa en el Múltiplo PER. Si la acción de Apple vale 180$ y el EPS es 6$, su P/E es de 30x.",
      interconnections: "La métrica más vigilada de Wall Street de corto plazo.",
      derivedMetrics: "Price/Earnings Ratio (P/E)."
    },
    {
      id: "eps_diluted", name: "Beneficio Por Acción Diluido (Diluted EPS)", value: 2.65, level: 1,
      definition: "Beneficio Neto / (Acciones actuales + TODAS las Opciones de ejecutivos Si Ejecutasen Mañana).",
      realWorldExample: "Una señal de conservadurismo: Muestra el EPS en el peor de los casos de dilución inminente para tu participación (Stock Options in The Money).",
      interconnections: "Debería ser usado siempre primariamente antes que el EPS básico para valorar.",
      derivedMetrics: "Siempre un pelín menor al EPS Normal."
    }
  ],
  balanceSheet: [
    {
      id: "header_assets", name: "ACTIVOS (Assets)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "header_current_assets", name: "Activos Corrientes", value: 0, isHeader: true, level: 1,
      definition: "Convertibles en efectivo en menos de 1 año.", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "cash", name: "Efectivo y Equivalentes", value: 50000, level: 2,
      definition: "Dinero en cuenta bancaria y en bonos del tesoro de muy corto plazo (liquidables en 90 días).",
      realWorldExample: "El saldo de Apple en las cuentas de JP Morgan listo para nóminas.",
      interconnections: "CONCILIACIÓN FINAL: Esta cifra tiene que ser exactamente igual al Efectivo Final en el Cash Flow Statement.",
      derivedMetrics: "Quick Ratio."
    },
    {
      id: "short_term_investments", name: "Inversiones a Corto Plazo", value: 30000, level: 2,
      definition: "Valores negociables, acciones o bonos que la empresa planea vender dentro de un año.",
      realWorldExample: "Dinero aparcado en Bonos del Tesoro a 6 meses para ganar un 5% de Yield.",
      interconnections: "Suele sumarse al Cash para dar la métrica pura de 'Liquidez inmediata' de la empresa.",
      derivedMetrics: "Cash & ST Investments."
    },
    {
      id: "ar", name: "Cuentas por Cobrar Comerciales", value: 15000, level: 2,
      definition: "Facturas emitidas a clientes que aún no han sido pagadas (ventas a crédito).",
      realWorldExample: "Cuantos iPhones mandó Apple a Best Buy que aún no le han sido pagados a los 60 días.",
      interconnections: "Un gran aumento de estas drena Cash Flow Ops, restando desde el Net Income en el CFS.",
      derivedMetrics: "Days Sales Outstanding (DSO)."
    },
    {
      id: "allowance_doubtful", name: "Menos: Provisión Cuentas Dudosas", value: -1000, level: 2,
      definition: "Reserva prudencial asumiendo que un % de los clientes simplemente nunca te pagará esa factura.",
      realWorldExample: "Apple asume que el 1% de las tiendas minoristas locales quebrará antes de pagar el cargamento.",
      interconnections: "Es un gasto contable (Bad Debt Expense) en el Income Statement que reduce la cuenta a cobrar aquí netamente.",
      derivedMetrics: ""
    },
    {
      id: "inventory", name: "Inventarios (Materias + Productos)", value: 10000, level: 2,
      definition: "Lo apilado en el almacén esperando ser vendido y lo que está fabricándose ahora mismo.",
      realWorldExample: "Pantallas apiladas esperando ser ensambladas + iPhones terminados en palés.",
      interconnections: "Absorbe liquidez de CFO. Y se convierte en COGS en el Income Statement cuando se venden.",
      derivedMetrics: "Inventory Turnover, Days Inventory Outstanding (DIO)."
    },
    {
      id: "prepaid_expenses", name: "Gastos Pagados por Anticipado", value: 2000, level: 2,
      definition: "Servicios por los que ya he pagado pero aún no he disfrutado (el derecho a disfrutarlos es un activo).",
      realWorldExample: "Seguro de las oficinas corporativas pagado por adelantado para todo el año en Enero.",
      interconnections: "Irá trasladándose poco a poco a Gastos Generales (SG&A) a medida que pasen los meses.",
      derivedMetrics: ""
    },
    {
      id: "total_current_assets", name: "Total Activos Corrientes", value: 106000, isTotal: true, level: 1,
      definition: "Todo el bloque de liquidez y operación a corto plazo de la empresa.",
      realWorldExample: "Con esto, la empresa tiene que hacer frente al bloque de 'Pasivos Corrientes'.",
      interconnections: "Parte del cálculo de Capital de Trabajo (Working Capital).",
      derivedMetrics: "Current Ratio (Current Assets / Current Liabilities)."
    },
    {
      id: "header_non_current_assets", name: "Activos No Corrientes", value: 0, isHeader: true, level: 1,
      definition: "Inversiones de larga duración, mayores a 1 año.", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "ppe", name: "Propiedades, Planta y Equipo (PP&E), Bruto", value: 100000, level: 2,
      definition: "El coste inicial en bloque de todas las oficinas, fábricas y servidores de la compañía.",
      realWorldExample: "El gasto original masivo de construir los Meta Datacenters o el Apple Park.",
      interconnections: "Su crecimiento bruto viene de los CapEx (Inversiones de Capital) en el Estado de Flujos Efectivo.",
      derivedMetrics: ""
    },
    {
      id: "accumulated_depreciation", name: "Menos: Depreciación Acumulada", value: -20000, level: 2,
      definition: "Lo que contablemente se asume que esos edificios o servidores ya han perdido de valor por el desgaste.",
      realWorldExample: "Cada año que pasa, un servidor de Google pierde el 25% de su valor contable.",
      interconnections: "Es la suma histórica de todos los gastos de depreciación anual del Income Statement.",
      derivedMetrics: "PP&E Neto."
    },
    {
      id: "rou_assets", name: "Activos por Derecho de Uso (Arrendamientos)", value: 15000, level: 2,
      definition: "Bajo la norma ASC 842, los arrendamientos largos (como locales) se consideran un 'Activo' (el derecho a usarlo).",
      realWorldExample: "Los 5 años de contrato garantizado de alquiler de una gran tienda en la Quinta Avenida.",
      interconnections: "Emparejado en el Balance con la cuenta de 'Pasivos por Arrendamiento'.",
      derivedMetrics: ""
    },
    {
      id: "goodwill", name: "Fondo de Comercio (Goodwill)", value: 40000, level: 2,
      definition: "El sobreprecio pagado al comprar otra empresa. (Precio pagado - Valor libro de los activos adquiridos).",
      realWorldExample: "Lo que pagó Microsoft 'de más' por LinkedIn, asumiendo sinergias de red y marca masivas.",
      interconnections: "Se somete a test de deterioro anual y puede generar masivos Impairment Charges de golpe.",
      derivedMetrics: ""
    },
    {
      id: "intangible_assets", name: "Activos Intangibles Netos", value: 10000, level: 2,
      definition: "Cosas sin forma física que producen valor: Patentes, Software, Marcas, Dominios de internet.",
      realWorldExample: "El valor de la licencia vitalicia del algoritmo subyacente o el dominio 'x.com'.",
      interconnections: "Genera gasto de amortización en cascada.",
      derivedMetrics: ""
    },
    {
      id: "total_assets", name: "Total Activos (Total Assets)", value: 251000, isTotal: true, level: 0,
      definition: "La suma final de las dos mitades de los activos (Corriente + No Corriente).",
      realWorldExample: "Todo el imperio controlado económicamente por la junta directiva de la corporación.",
      interconnections: "Es la base izquierda de la Ecuación Contable. Tiene que ser EXACTO a Pasivo + Patrimonio.",
      derivedMetrics: "Return on Assets (ROA)."
    },
    {
      id: "header_liabilities", name: "PASIVOS (Liabilities)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "header_current_liabilities", name: "Pasivos Corrientes", value: 0, isHeader: true, level: 1,
      definition: "Obligaciones a liquidar en menos de un año.", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "ap", name: "Cuentas por Pagar (Accounts Payable)", value: 18000, level: 2,
      definition: "Lo que la empresa debe de facto a sus proveedores por materiales provistos pero aún no pagados.",
      realWorldExample: "Samsung te entregó 1 millón de pantallas ayer, pero negociais no pagarles hasta dentro de 60 días.",
      interconnections: "Un aumento drástico aquí ES BUENO para el Cash Flow Ops a corto plazo (financiación gratis por el proveedor).",
      derivedMetrics: "Days Payable Outstanding (DPO)."
    },
    {
      id: "accrued_expenses", name: "Gastos Acumulados (Accrued Exp.)", value: 12000, level: 2,
      definition: "Gastos en los que se ha incurrido (ej, empleados trabajando en Diciembre) que se pagarán el mes siguiente (Enero).",
      realWorldExample: "Los bonos anuales de los directivos generados este año fiscal, pero que se firman y pagan el trimestre siguiente.",
      interconnections: "Reduce el Net Income hoy, pero no resta caja hoy. Se suma temporalmente en el CFS.",
      derivedMetrics: ""
    },
    {
      id: "deferred_revenue_st", name: "Ingresos Diferidos (Corto Plazo)", value: 15000, level: 2,
      definition: "Dinero recaudado por un servicio... que aún no hemos prestado.",
      realWorldExample: "Cobrar todo 1 año de suscripción a Netflix hoy. ¡Le debor a Netflix 12 meses de películas! Ese dinero es deuda (pasivo).",
      interconnections: "Es oro puro (unfree float) para suscripciones SaaS (Software-as-a-service) y un inflowazo en CFS.",
      derivedMetrics: "Billings = Revenue + Change in Deferred Rev."
    },
    {
      id: "current_debt", name: "Deuda a Corto Plazo y Pagare", value: 5000, level: 2,
      definition: "Líneas de crédito revólver y la porción de los bonos principales a pagar este año.",
      realWorldExample: "La letra del préstamo corporativo del banco a pasar por caja en Octubre.",
      interconnections: "Pesa en la salud inminente de la empresa si los tipos de interés están altísimos.",
      derivedMetrics: ""
    },
    {
      id: "total_current_liabilities", name: "Total Pasivos Corrientes", value: 50000, isTotal: true, level: 1,
      definition: "El peso financiero inminente (a 1 año vista) sobre el equipo directivo.",
      realWorldExample: "Lo que habrá que desembolsar obligatoriamente sí o sí inminentemente.",
      interconnections: "Se resta a Corrientes Activos para el net working capital (NWC).",
      derivedMetrics: "Net Working Capital."
    },
    {
      id: "header_non_current_liabilities", name: "Pasivos No Corrientes", value: 0, isHeader: true, level: 1,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "long_term_debt", name: "Deuda a Largo Plazo (Long-term Debt)", value: 60000, level: 2,
      definition: "Bonos corporativos aparcados a grandes plazos (5, 10, 30 años) para expandir el negocio agresivamente.",
      realWorldExample: "Las decenas de miles de millones en bonos que ha emitido Apple para recomprar sus propias acciones masivamente.",
      interconnections: "Generan el Gasto por Interés masivo del Income Statement. Restan mucho poder en las valoraciones.",
      derivedMetrics: "Debt-to-Equity, Net Debt/EBITDA."
    },
    {
      id: "lease_liabilities", name: "Pasivos por Arrendamiento", value: 15000, level: 2,
      definition: "El contra-valor de los ROU Assets. Dinero total que estás atado a pagar en los próximos 10 años por locales alquilados comerciales.",
      realWorldExample: "Estar obligado legalmente a pagar $20M de alquiler a un centro comercial a 10 años aunque cierres la tienda mañana.",
      interconnections: "Iguala al valor neto de sus Activos ROU y se amortizan al unísono contablemente.",
      derivedMetrics: ""
    },
    {
      id: "total_liabilities", name: "Total Pasivos", value: 125000, isTotal: true, level: 0,
      definition: "Toda la deuda exterior e interna operativamente (Obligaciones).",
      realWorldExample: "El total del dinero que la corporación le debe al mundo externo, bancos, tenedores de bonos y proveedores.",
      interconnections: "La suma global es el peso contra el capital accionarial de los fundadores y bolsa.",
      derivedMetrics: "Debt/Asset Ratio."
    },
    {
      id: "header_equity", name: "PATRIMONIO NETO (Shareholders' Equity)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "common_stock", name: "Acciones Ordinarias & Capital APIC", value: 10000, level: 2,
      definition: "El mínimo valor inicial más la prima de emisión de cuando se vendieron acciones originariamente para arrancar la compañía.",
      realWorldExample: "Lo que pagaron los VCs y pequeños inversores en la IPO inicial ('Initial Public Offering') inyectando flujo a los fundadores.",
      interconnections: "Sube si se imprimen y venden nuevas shares (y el inversor padece dilución).",
      derivedMetrics: ""
    },
    {
      id: "retained_earnings", name: "Ganancias Retenidas", value: 120000, level: 2,
      definition: "Beneficios netos acumulados a lo largo de décadas de operación de la empresa restando los dividendos distribuidos.",
      realWorldExample: "Toda la hucha gigantesca que Meta no ha decidido aún como gastar y se acumula en patrimonio.",
      interconnections: "Viene inyectado en sangre matemáticamente desde la línea 'Net Income' todos los años directamente a los accionistas.",
      derivedMetrics: "Return on Equity (ROE)."
    },
    {
      id: "aoci", name: "AOCI (Otro Resultado Integral Acumulado)", value: 6000, level: 2,
      definition: "Ganancias muy esotéricas y latentes que por ley no pasan por el State of Resulst (Derivados, Forex).",
      realWorldExample: "Fluctuaciones temporales masivas en Bonos de inversión que Apple no ha vendido ni va a vender en décadas.",
      interconnections: "No impactan ganancia general. Es un ajuste patrimonial directo.",
      derivedMetrics: ""
    },
    {
      id: "treasury_stock", name: "Acciones en Tesorería (Treasury Stock)", value: -10000, level: 2,
      definition: "Un valor en NEGATIVO. Representa cuantas acciones la propia compañía le ha readquirido al mercado abierto extinguiendo accionistas.",
      realWorldExample: "Las acciones retiradas y enterradas de circulación de Apple. Al haber menos, las de los fundadores valen proporcionalmente más porción de la tarta.",
      interconnections: "Fuerte caída del Cash en los FCF (salida de Cash Financing).",
      derivedMetrics: "Share Repurchase Yield."
    },
    {
      id: "total_equity", name: "Total Patrimonio Neto (Valor Libros)", value: 126000, isTotal: true, level: 0,
      definition: "El valor teórico en libros para los dueños reales (Acciones Ordinarias). Activos - Pasivos.",
      realWorldExample: "Como si disolviéramos todo el imperio de Microsoft vendiendo los Activos por su precio libro contablemente y pagando Pasivos.",
      interconnections: "Sera la denominación del Return On Equity a 3 o 5 años para Wall Street.",
      derivedMetrics: "Price-to-Book Ratio (P/B)."
    },
    {
      id: "total_liab_eq", name: "Total Pasivos y Patrimonio", value: 251000, isTotal: true, level: 0,
      definition: "La suma estricta y matemática final del lado derecho del Balance. Activos = Pasivos + Equity. ($251.000)",
      realWorldExample: "Si difiere por un céntimo en el Excel de los auditores EY, PWC... hay fraude, fallo humano masivo o auditoria errónea.",
      interconnections: "Siempre iguala minuciosamente Total Assets de la línea 15.",
      derivedMetrics: ""
    }
  ],
  cashFlow: [
    {
      id: "header_cfo", name: "Flujos de Efectivo de Actividades Operativas (CFO)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "net_income_cfs", name: "Beneficio Neto", value: 27000, level: 1,
      definition: "La ganancia final extraída de la primera página (Income Statement).",
      realWorldExample: "El ancla de todo modelo de cash flow indirecto.",
      interconnections: "Es la misma línea que la final del Income Statement y lo que entra a Retained Earnings.",
      derivedMetrics: ""
    },
    {
      id: "header_non_cash", name: "Ajustes por Partidas No Monetarias", value: 0, isHeader: true, level: 1,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "cfs_da", name: "Depreciación y Amortización", value: 5000, level: 2,
      definition: "Sumamos todo el gasto de D&A que se restó en el Income Statement, ya que no implicó salida de cash.",
      realWorldExample: "Es el ajuste no-monetario más grande en la inmensa mayoría de corporaciones.",
      interconnections: "Aísla la caja generada obviando los gastos de capital del pasado.",
      derivedMetrics: ""
    },
    {
      id: "sbc", name: "Compensación Basada en Acciones (SBC)", value: 3000, level: 2,
      definition: "El sueldo pagado a los empleados en 'Stock Options' (papelitos) en lugar de en Dólares.",
      realWorldExample: "Muy común en SaaS/Tech. Suma al Cash Flow porque la empresa no gastó Dólares reales, pero el accionista sufre dilución en la sombra.",
      interconnections: "Estaba restado en el SG&A / R&D del Income Statement.",
      derivedMetrics: "SBC / Revenue."
    },
    {
      id: "deferred_taxes_cfs", name: "Gasto/(Beneficio) por Impuestos Diferidos", value: -1000, level: 2,
      definition: "Ajuste entre los impuestos que la empresa dice deber contablemente y los que pagó físicamente a Hacienda ese año.",
      realWorldExample: "Apple adelantando pagos fiscales reales (Cash out) en Irlanda mayores a lo que dictaba su P&L para este trimestre.",
      interconnections: "Deriva de las variaciones del Deferred Tax Liability y Asset en Balance.",
      derivedMetrics: ""
    },
    {
      id: "header_wc", name: "Cambios en Capital de Trabajo", value: 0, isHeader: true, level: 1,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "cfs_ar", name: "Aumento / (Disminución) en Cuentas por Cobrar", value: -3000, level: 2,
      definition: "Valores Negativos (-) indican que dimos MÁS crédito, Valores (+) que cobramos facturas pasadas.",
      realWorldExample: "Si vendí mucho a meses sin intereses, mis ventas suben en el Income Statement, pero este rubro me quita el cash en el CFS.",
      interconnections: "Matemáticamente es la Inversa de la variación interanual en Balance.",
      derivedMetrics: ""
    },
    {
      id: "cfs_inv", name: "Aumento / (Disminución) en Inventarios", value: -2000, level: 2,
      definition: "Si la bodega se llenó de mercadería, te gastaste el cash comprándola.",
      realWorldExample: "Acopio masivo de titanio para los iPhones pre-navidad (- Cash).",
      interconnections: "",
      derivedMetrics: ""
    },
    {
      id: "cfs_ap", name: "Aumento / (Disminución) en Cuentas por Pagar", value: 4000, level: 2,
      definition: "Si aplazaste más pagos a proveedores (+), te quedaste el dinero en el bolsillo temporalmente (+ Cash).",
      realWorldExample: "Aplazar pagos a Foxconn nos da 4,000 extra de maniobra ahora.",
      interconnections: "",
      derivedMetrics: ""
    },
    {
      id: "total_cfo", name: "Flujo Net Provincial Act. Operativas", value: 33000, isTotal: true, level: 0,
      definition: "El rey del análisis crediticio. Dinero puro generado por el core business.",
      realWorldExample: "Determina si el modelo de negocio es 'una imprenta de billetes' o un sumidero constante.",
      interconnections: "Junto con CapEx forma el Free Cash Flow (FCF).",
      derivedMetrics: "Operating Cash Flow (CFO)."
    },
    {
      id: "header_cfi", name: "Flujos de Efectivo de Actividades de Inversión (CFI)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "capex", name: "Gastos de Capital (CAPEX)", value: -8000, level: 1,
      definition: "Dinero gastado comprando la maquinaria dura, servidores y edificios nuevos para crecer o mantener ventas.",
      realWorldExample: "El principal drenaje de empresas capital-intensivas (Telcos construyendo antenas, Airlines comprando aviones).",
      interconnections: "Es la 'sangre' que alimenta a la bestia de Property Plant & Equipment (Balance).",
      derivedMetrics: "CapEx / Sales."
    },
    {
      id: "investments_buy_sell", name: "Compras/Ventas de Valores Negociables (Neto)", value: -2000, level: 1,
      definition: "Aparcando el CFO sobrante en Bonos del Tesoro o ETFs en lugar de en bancos puros.",
      realWorldExample: "Apple moviendo miles de millones mensualmente a T-Bills para buscar Yield.",
      interconnections: "Aumenta la partida Inversiones Corto/Largo plazo del balance.",
      derivedMetrics: ""
    },
    {
      id: "ma_cash", name: "Pagos por Adquisiciones (M&A)", value: -5000, level: 1,
      definition: "El cheque físico cortado para comprar a una startup o competidor (Neto del Cash que estuviera ya en la startup).",
      realWorldExample: "Cuando Microsoft sacó del banco la parte Cash para comprar Activision Blizzard.",
      interconnections: "Mueve radicalmente el Goodwill y los Intangibles en el Balance Post-Fusión.",
      derivedMetrics: ""
    },
    {
      id: "total_cfi", name: "Flujo Net Act. de Inversión", value: -15000, isTotal: true, level: 0,
      definition: "Siempre suele ser negativo para empresas grandes (siempre están invirtiendo los excedentes operacionales).",
      realWorldExample: "",
      interconnections: "",
      derivedMetrics: ""
    },
    {
      id: "header_cff", name: "Flujos de Efectivo de Actividades de Financiación (CFF)", value: 0, isHeader: true, level: 0,
      definition: "", realWorldExample: "", interconnections: "", derivedMetrics: ""
    },
    {
      id: "debt_issuance", name: "Ingresos por Emisión de Deuda", value: 10000, level: 1,
      definition: "Dinero fresco entrando porque le pedimos al banco/mercado.",
      realWorldExample: "Venta exitosa de 10.000 Millones en nuevos bonos a 10 años en el mercado bursátil.",
      interconnections: "Aumenta proporcionalmente la Long-term Debt en el pasivo.",
      derivedMetrics: ""
    },
    {
      id: "debt_repayment", name: "Pagos de Principal de Deuda", value: -6000, level: 1,
      definition: "Devolución pura del dinero prestado (El interés está metido arriba en Operativas vía Income Statement).",
      realWorldExample: "Pagamos la última cuota del préstamo sindicado de 2015 que vencía este año.",
      interconnections: "Baja agresivamente las deudas del pasivo.",
      derivedMetrics: ""
    },
    {
      id: "share_repurchase", name: "Recompra de Acciones", value: -10000, level: 1,
      definition: "Dinero sacado al mercado para absorber propias participaciones, elevando el precio de las restantes.",
      realWorldExample: "El principal uso que le da Apple a su brutal y monopolísitico Free Cash Flow anual.",
      interconnections: "Incrementa astronómicamente el 'Treasury Stock' (negativo) en Patrimonio del Balance.",
      derivedMetrics: ""
    },
    {
      id: "dividends_paid", name: "Pago de Dividendos", value: -5000, level: 1,
      definition: "Dinero entregado como 'premio' trimestralmente en Dólares fríos a los portadores de acciones.",
      realWorldExample: "El dividendo por acción que declaran McDonald's o CocaCola históricamente siempre creciente.",
      interconnections: "Resta del Retained Earnings contable del año de la compañía.",
      derivedMetrics: ""
    },
    {
      id: "total_cff", name: "Flujo Net Act. de Financiación", value: -11000, isTotal: true, level: 0,
      definition: "Cómo se ha gestionado estructuralmente el Cash Sobrante de Inversiones (¿Me pago o pago a los bonistas?).",
      realWorldExample: "Si es negativo la compañía se desapalanca o enriquece al Inversor. Si es positivo se suele usar para quemar en R&D si es startup madura.",
      interconnections: "",
      derivedMetrics: ""
    },
    {
      id: "fx_cash_effect", name: "Efecto de Tipo de Cambio", value: 200, level: 1,
      definition: "Ajuste suelto porque los euros/yenes depositados en cuentas extranjeras ahora valen más o menos dólares que al inicio del año.",
      realWorldExample: "",
      interconnections: "",
      derivedMetrics: ""
    },
    {
      id: "net_change_cash", name: "Aumento/(Disminución) Neto Efectivo", value: 7200, isTotal: true, level: 0,
      definition: "La suma total absoluta de CFO + CFI + CFF + FX Effect.",
      realWorldExample: "En cuántos dólares fríos de banco varió la cuenta de la empresa en 365 días.",
      interconnections: "Debe sumar Cash Inicial para igualar la línea de 'Efectivo' del Balance Actual.",
      derivedMetrics: ""
    }
  ]
};

// ... Standard Company Data ... (kept as is above)

export const bankCompanyData: CompanyData = {
  incomeStatement: [
    {
      id: "interest_income", name: "Interest Income (Ingresos por Intereses)", value: 80000,
      definition: "Ingresos generados por los préstamos comerciales, hipotecas y tarjetas de crédito emitidas por el banco.",
      realWorldExample: "En JPMorgan Chase, los intereses que cobran a los clientes que usan sus tarjetas Sapphire o tienen hipotecas con ellos.",
      interconnections: "Es la 'Top Line' tradicional de un banco.",
      derivedMetrics: "Net Interest Margin (NIM)."
    },
    {
      id: "interest_expense", name: "Interest Expense (Gasto por Intereses)", value: 30000,
      definition: "Lo que el banco paga a los depositantes por guardar su dinero allí, o a otros bancos por pedir prestado.",
      realWorldExample: "El 4% de APY que JPMorgan podría pagar a sus clientes en cuentas de ahorro de alto rendimiento.",
      interconnections: "Se resta de los Ingresos por Intereses para obtener el Net Interest Income.",
      derivedMetrics: "Cost of Funds."
    },
    {
      id: "nii", name: "Net Interest Income (NII)", value: 50000, isTotal: true,
      definition: "La diferencia entre los intereses que cobra el banco y los intereses que paga. El núcleo del negocio bancario.",
      realWorldExample: "El margen directo de beneficio puro de JPMorgan por su labor de intermediario financiero.",
      interconnections: "Equivale al Gross Profit en una empresa estándar.",
      derivedMetrics: "Net Interest Margin (NIM)."
    },
    {
      id: "non_interest_income", name: "Non-Interest Income (Ingresos No por Intereses)", value: 40000,
      definition: "Comisiones, tarifas de gestión de patrimonio, comisiones de banca de inversión y trading.",
      realWorldExample: "Las comisiones de $35 por sobregiro y los 'fees' que cobra Goldman Sachs por asesorar en fusiones.",
      interconnections: "Suma al total de ingresos netos del banco.",
      derivedMetrics: "Efficiency Ratio."
    },
    {
      id: "provision_losses", name: "Provision for Credit Losses (Provisiones)", value: 15000,
      definition: "Dinero reservado para cubrir préstamos que los clientes probablemente no van a devolver (defaults).",
      realWorldExample: "Si hay una recesión, Bank of America aumenta las provisiones porque sabe que más gente dejará de pagar sus hipotecas.",
      interconnections: "Es un gasto directamente deducido antes de los beneficios y refleja riesgo macroeconómico.",
      derivedMetrics: "Net Charge-Off Ratio."
    },
    {
      id: "net_income", name: "Net Income (Beneficio Neto)", value: 25000, isTotal: true,
      definition: "Beneficio final para los accionistas del banco.",
      realWorldExample: "Beneficio reportado por JPMorgan, que se usa para recompras o dividendos.",
      interconnections: "Va hacia Retained Earnings en el balance.",
      derivedMetrics: "ROA, ROE, CET1 Ratio."
    }
  ],
  balanceSheet: [
    {
      id: "loans", name: "Net Loans (Préstamos Netos)", value: 900000,
      definition: "Dinero prestado a clientes. Para un banco, un préstamo es un activo porque les genera intereses.",
      realWorldExample: "Hipotecas a 30 años y saldos rotativos de tarjetas de crédito poseídos por Citigroup.",
      interconnections: "Es la fuente principal de 'Interest Income'.",
      derivedMetrics: "Loan-to-Deposit Ratio."
    },
    {
      id: "securities", name: "Investment Securities", value: 300000,
      definition: "Bonos gubernamentales y MBS comprados por el banco para ganar rendimiento con los depósitos sobrantes.",
      realWorldExample: "Silicon Valley Bank tenía demasiados de estos a largo plazo, causando su caída cuando los tipos subieron.",
      interconnections: "Generan también Interest Income.",
      derivedMetrics: "Liquidity Coverage Ratio (LCR)."
    },
    {
      id: "total_assets", name: "Total Assets", value: 1200000, isTotal: true,
      definition: "Total de préstamos, efectivo, y valores. En un banco son GIGANTES en comparación a su capital.",
      realWorldExample: "A. assets de JPMorgan superan los 3 billones de dólares.",
      interconnections: "Debe igualar los depósitos y el capital (Equity).",
      derivedMetrics: "ROA."
    },
    {
      id: "deposits", name: "Deposits (Depósitos de Clientes)", value: 1000000,
      definition: "Dinero en las cuentas corrientes y de ahorro de los clientes. ¡Para un banco los depósitos son un Pasivo (deuda)!",
      realWorldExample: "Tu cuenta de ahorros en Wells Fargo es una deuda que el banco tiene contigo.",
      interconnections: "Alimentan el 'Interest Expense'.",
      derivedMetrics: "Loan-to-Deposit Ratio."
    },
    {
      id: "equity", name: "Shareholders Equity (Capital)", value: 100000, isTotal: true,
      definition: "El capital real base del banco (colchón de seguridad) para absorber pérdidas.",
      realWorldExample: "Capital exigido por los reguladores federales para evitar que JPMorgan quiebre si hay impagos.",
      interconnections: "Sujeto a test de estrés bancarios (CCAR).",
      derivedMetrics: "CET1 Ratio, Tier 1 Capital Ratio, ROE."
    }
  ],
  cashFlow: [
    {
      id: "net_income_cfs", name: "Net Income", value: 25000,
      definition: "Beneficio contable neto.",
      realWorldExample: "Igual que una empresa estándar.",
      interconnections: "Punto de partida.",
      derivedMetrics: ""
    },
    {
      id: "change_loans", name: "Change in Loans (Préstamos emitidos)", value: -50000,
      definition: "Cuando un banco presta dinero, es una salida de CADA (Cash Outflow).",
      realWorldExample: "Dar nuevas hipotecas disminuye el dinero físico en las bóvedas del banco.",
      interconnections: "Se suma a Activos en Balance, pero resta en Flujo de Efectivo.",
      derivedMetrics: ""
    },
    {
      id: "change_deposits", name: "Change in Deposits (Nuevos Depósitos)", value: 40000,
      definition: "Cuando entran nuevos depósitos, es una entrada de CAJA (Cash Inflow).",
      realWorldExample: "Recibir las nóminas de clientes a la compañía suma liquidez real al banco.",
      interconnections: "Suma a Pasivos, suma al Flujo.",
      derivedMetrics: ""
    }
  ]
};

export const reitCompanyData: CompanyData = {
  incomeStatement: [
    {
      id: "rental_income", name: "Rental Income (Ingresos por Alquileres)", value: 50000,
      definition: "Ingresos procedentes de los alquileres pagados por inquilinos.",
      realWorldExample: "En Simon Property Group (malls), el alquiler base que pagan tiendas como Zara o Apple Store por estar en el centro comercial.",
      interconnections: "Equivale a Ventas (Revenue).",
      derivedMetrics: "Same-Store NOI Growth."
    },
    {
      id: "property_opex", name: "Property Operating Expenses", value: 15000,
      definition: "Costes directos de mantener y operar los edificios (mantenimiento, seguro, impuestos locales).",
      realWorldExample: "El pago a la seguridad del centro comercial y la electricidad de zonas comunes.",
      interconnections: "Resta de Rental Income.",
      derivedMetrics: "Operating Margin."
    },
    {
      id: "noi", name: "NOI (Net Operating Income)", value: 35000, isTotal: true,
      definition: "La métrica central en Real Estate: Ingresos directos de propiedades menos costes directos de las propiedades. (Ignora corporativo y D&A).",
      realWorldExample: "Lo que el conjunto de todos los Malls genera limpiamente antes de pagar la hipoteca y las oficinas centrales.",
      interconnections: "Extremadamente crítico para valorar propiedades usando Cap Rates.",
      derivedMetrics: "Cap Rate = NOI / Property Value."
    },
    {
      id: "depreciation", name: "Depreciation (Depreciación)", value: 20000,
      definition: "Gasto de depreciación de edificios. En REITs es engañoso: los edificios suelen APRECIARSE, no perder valor.",
      realWorldExample: "Según normativas, Simon Property debe depreciar sus Malls a 39 años contablemente, asumiendo que el mall cada vez vale menos, lo que raramente pasa en buenas zonas.",
      interconnections: "Hace que el Beneficio Neto sea muy bajo contablemente, aunque la empresa genere muchísimo efectivo. Obliga a usar métricas como el FFO.",
      derivedMetrics: "FFO."
    },
    {
      id: "net_income", name: "Net Income (GAAP)", value: 5000, isTotal: true,
      definition: "Beneficio Neto contable. Suele ser irrelevante en REITs por culpa de la depreciación gigantesca.",
      realWorldExample: "Parece que el REIT gana poquísimo dinero, pero es un efecto contable.",
      interconnections: "Punto de partida engañoso del Cash Flow.",
      derivedMetrics: "NO usar PER."
    },
    {
      id: "ffo", name: "FFO (Funds From Operations)", value: 25000, isTotal: true,
      definition: "Métrica estándar en REITs (Net Income + Depreciación). El 'verdadero' beneficio recurrente que el REIT tiene para pagar dividendos.",
      realWorldExample: "Lo que Simon Property Group tiene en cash real para repartir dividendos a sus inversores.",
      interconnections: "Sustituye al Beneficio Neto en todas las valoraciones de Real Estate (P/FFO reemplaza al P/E).",
      derivedMetrics: "Price/FFO, AFFO."
    }
  ],
  balanceSheet: [
    {
      id: "real_estate", name: "Real Estate Properties (Propiedades)", value: 500000,
      definition: "El valor de todos los locales comerciales, hospitales o viviendas del REIT contablemente.",
      realWorldExample: "Suele estar anotado al \"Coste de Compra Histórico menos depreciación\", por lo que NO refleja el valor de mercado real actual (que suele ser mucho mayor).",
      interconnections: "Genera Rental Income y Depreciación.",
      derivedMetrics: "Gross Asset Value (GAV)."
    },
    {
      id: "mortgages", name: "Mortgages Payable (Hipotecas/Deuda)", value: 250000,
      definition: "Deuda directamente vinculada a las propiedades.",
      realWorldExample: "Hipotecas comerciales sobre edificios individuales.",
      interconnections: "Sincero apalancamiento.",
      derivedMetrics: "LTV (Loan to Value)."
    }
  ],
  cashFlow: [
    {
      id: "ffo_cfs", name: "FFO", value: 25000,
      definition: "El 'Cash Flow' básico de un REIT.",
      realWorldExample: "Dinero listo para dividendos.",
      interconnections: "Viene del Net Income sumando D&A.",
      derivedMetrics: "Payout Ratio."
    },
    {
      id: "dividends", name: "Dividends Paid (Dividendos Pagados)", value: -20000,
      definition: "A diferencia de empresas normales, por LEY, un REIT debe distribuir el 90% de sus ganancias imponibles como dividendo.",
      realWorldExample: "Yields altísimos (5-8%) porque el gobierno fuerza la distribución a cambio de no pagar impuesto corporativo.",
      interconnections: "Fuerte drenaje de caja que deben reponer emitiendo nueva deuda o capital constantemente.",
      derivedMetrics: "Dividend Yield."
    }
  ]
};

export const getCompanyData = (type: 'standard' | 'bank' | 'reit'): CompanyData => {
  if (type === 'bank') return bankCompanyData;
  if (type === 'reit') return reitCompanyData;
  return standardCompanyData;
};
