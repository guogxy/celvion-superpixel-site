'use client';

import { useEffect, useState } from 'react';

export type Language = 'zh' | 'en' | 'fr' | 'it' | 'es' | 'de' | 'ru' | 'ja' | 'ko';

export const LANG_OPTIONS: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'zh', label: '简体中文' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'it', label: 'Italiano' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'ru', label: 'Русский' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
];

const SUPPORTED: ReadonlyArray<Language> = ['zh', 'en', 'fr', 'it', 'es', 'de', 'ru', 'ja', 'ko'];
const STORAGE_KEY = 'celvion-superpixel-language';

export function normalizeLanguage(raw: string | null | undefined): Language | null {
  if (!raw) return null;
  const s = raw.trim().toLowerCase();
  if ((SUPPORTED as ReadonlyArray<string>).includes(s)) return s as Language;
  for (const code of SUPPORTED) {
    if (s.startsWith(code)) return code;
  }
  return null;
}

export function useSuperPixelLanguage(): [Language, (next: Language) => void] {
  const [language, setLanguage] = useState<Language>('zh');

  useEffect(() => {
    let preferred: Language = 'en';
    try {
      const q = normalizeLanguage(new URLSearchParams(window.location.search).get('lang'));
      const saved = normalizeLanguage(window.localStorage.getItem(STORAGE_KEY));
      preferred = q ?? saved ?? normalizeLanguage(navigator.language) ?? 'en';
    } catch {
      preferred = 'en';
    }
    document.documentElement.lang = preferred === 'zh' ? 'zh-Hans' : preferred;
    const timer = window.setTimeout(() => setLanguage(preferred), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (next: Language) => {
    setLanguage(next);
    document.documentElement.lang = next === 'zh' ? 'zh-Hans' : next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    if (window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  };

  return [language, update];
}

export interface SuperPixelCopy {
  navOverview: string;
  navFeatures: string;
  navSupport: string;
  navPrivacy: string;
  navTerms: string;
  navLicenses: string;
  eyebrow: string;
  title: string;
  lede: string;
  soon: string;
  support: string;
  note: string;
  chipOne: string;
  chipTwo: string;
  workflowEyebrow: string;
  workflowTitle: string;
  workflowBody: string;
  features: ReadonlyArray<readonly [string, string, string]>;
  reachEyebrow: string;
  reachTitle: string;
  reachBody: string;
  rawTitle: string;
  rawBody: string;
  privacyEyebrow: string;
  privacyTitle: string;
  privacyBody: string;
  privacyLink: string;
  footer: string;
  coreStatement: string;
  stillNeedHelp: string;
  emailSupport: string;
  onThisPage: string;
  docNotice: string;
}

export const COPY: Record<Language, SuperPixelCopy> = {
  en: {
    navOverview: 'Overview',
    navFeatures: 'Features',
    navSupport: 'Support',
    navPrivacy: 'Privacy',
    navTerms: 'Terms',
    navLicenses: 'Licenses',
    eyebrow: 'Computational telephoto camera',
    title: 'See more detail.\nFrom your iPhone.',
    lede: 'Celvion SuperPixel captures multiple observations and processes them entirely on your iPhone. Smart Capture labels any fallback honestly; True Super Resolution publishes only results that pass its authenticity checks. If a strict capture fails but leaves a verified single-frame source, you can choose a separate on-device AI recovery pass.',
    soon: 'Coming to the App Store',
    support: 'Get support',
    note: 'Designed for supported iPhone rear-camera systems — from single-camera models to Pro telephoto hardware.',
    chipOne: 'first pass',
    chipTwo: 'native capture',
    workflowEyebrow: 'Native camera. Serious computation.',
    workflowTitle: 'A clearer way to reach farther.',
    workflowBody: 'SuperPixel uses the physical camera available on your iPhone, then adds carefully bounded multi-frame reconstruction instead of pretending a crop is optical zoom.',
    features: [
      ['01', 'Capture a real burst', 'JPG uses Apple camera frameworks and the selected physical lens; Bayer RAW is offered only when that lens reports support.'],
      ['02', 'Reconstruct, not just resize', 'Only multi-frame results that pass the formal authenticity checks are labeled True Super Resolution.'],
      ['03', 'Choose the final finish', 'Eligible fusion results can use optional on-device AI denoising or enhancement. If strict fusion fails but a verified single-frame source was retained, the library can separately offer ordinary 2× AI recovery or same-size AI denoising. Neither is a multi-frame result.'],
      ['04', 'Truthful result states', 'The app distinguishes authentic fusion, single-frame fallback, multi-frame fallback, single-frame AI recovery, and neural enhancement. Standard EXIF and GPS are exported only as configured.'],
    ],
    reachEyebrow: 'For supported iPhone camera systems',
    reachTitle: 'Computed reach for Air.\nPhysical telephoto first on Pro.',
    reachBody: 'On iPhone models without a physical telephoto lens, SuperPixel uses multi-frame evidence to improve supported 2×–4× computational views when the scene allows it. On Pro models, it first selects an available physical lens, then applies bounded reconstruction. Results vary with light, motion, focus, hardware, and temperature.',
    rawTitle: 'Bayer RAW when the physical lens exposes it. JPG otherwise.',
    rawBody: 'SuperPixel checks the selected physical camera at runtime. Smart Capture can use JPG when RAW is unavailable. True Super Resolution never relabels a fallback as an authentic result. When strict fusion fails, only an identity-checked source can unlock a separately labeled single-frame AI 2× or denoise action.',
    privacyEyebrow: 'Private by design',
    privacyTitle: 'Your photos stay on your iPhone.',
    privacyBody: 'Capture, alignment, MFSR reconstruction, optional AI enhancement, and export happen locally. No account, advertising tracker, or developer photo server is required.',
    privacyLink: 'Read the privacy policy',
    footer: 'All rights reserved.',
    coreStatement: 'Core statement',
    stillNeedHelp: 'Still need help? Contact the developer directly.',
    emailSupport: 'Email support',
    onThisPage: 'On this page',
    docNotice: '',
  },
  zh: {
    navOverview: '首页',
    navFeatures: '功能',
    navSupport: '支持',
    navPrivacy: '隐私',
    navTerms: '使用条款',
    navLicenses: '许可证',
    eyebrow: '计算长焦相机',
    title: '让手里的镜头，\n看见更多细节。',
    lede: 'Celvion SuperPixel 连续采集多次观测，并在 iPhone 本机完成处理。“智能成片”会如实标注降级结果；“真实超分”只发布通过真实性验证的成片。如果严格拍摄失败但保留了经验证的单帧来源，你还可以单独选择设备端 AI 补救。',
    soon: '即将登陆 App Store',
    support: '获取支持',
    note: '面向受支持的 iPhone 后置相机系统——从单摄机型到 Pro 长焦硬件。',
    chipOne: '首轮候选',
    chipTwo: '原生采集',
    workflowEyebrow: '原生相机，认真计算',
    workflowTitle: '用更清晰的方式，看得更远。',
    workflowBody: 'SuperPixel 先调用 iPhone 实际可用的物理镜头，再进行有边界的多帧重建；不会把普通裁切冒充成光学变焦。',
    features: [
      ['01', '真实多帧采集', 'JPG 通过 Apple 原生相机框架从所选物理镜头采集；只有该镜头实际支持时才提供 Bayer RAW。'],
      ['02', '重建，而不只是放大', '只有通过正式真实性验证的多帧结果，才会被标记为“真实超分”。'],
      ['03', '成片方式由你选择', '符合条件的融合结果可使用设备端 AI 降噪或增强。如果严格融合失败但保留了经验证的单帧来源，作品库会单独提供普通 2× AI 补救或原尺寸 AI 降噪；它们都不是多帧真实超分。'],
      ['04', '结果状态如实标注', 'App 会区分真实融合、单帧降级、多帧降级、单帧 AI 补救与神经增强；标准 EXIF 与 GPS 仅按你的设置导出。'],
    ],
    reachEyebrow: '面向受支持的 iPhone 相机系统',
    reachTitle: 'Air 使用多帧计算，\nPro 优先调用物理长焦。',
    reachBody: '在没有物理长焦的 iPhone 上，SuperPixel 会在场景证据足够时，利用多帧信息改善受支持的 2×–4× 计算视角；在 Pro 机型上，它会先选择可用的物理镜头，再进行有边界的重建。实际结果会受光线、运动、对焦、硬件与温度影响。',
    rawTitle: '物理镜头提供 Bayer RAW 才使用 RAW，否则使用 JPG。',
    rawBody: 'SuperPixel 会在运行时检查当前物理镜头。“智能成片”可在 RAW 不可用时使用 JPG；“真实超分”不会把降级结果重新标成真实超分。严格融合失败后，只有通过身份验证的来源才会显示单独的 AI 2× 或降噪操作。',
    privacyEyebrow: '隐私优先',
    privacyTitle: '照片始终留在你的 iPhone。',
    privacyBody: '拍摄、对齐、MFSR 重建、可选 AI 增强与导出均在本地完成，无需账户、广告跟踪器或开发者照片服务器。',
    privacyLink: '阅读隐私政策',
    footer: '保留所有权利。',
    coreStatement: '核心说明',
    stillNeedHelp: '仍有问题？直接联系开发者。',
    emailSupport: '发送邮件',
    onThisPage: '本页内容',
    docNotice: '',
  },
  fr: {
    navOverview: 'Accueil',
    navFeatures: 'Fonctions',
    navSupport: 'Assistance',
    navPrivacy: 'Confidentialité',
    navTerms: 'Conditions',
    navLicenses: 'Licences',
    eyebrow: 'Téléobjectif computationnel',
    title: 'Voyez plus de détails.\nDepuis votre iPhone.',
    lede: 'Celvion SuperPixel capture plusieurs observations et les traite entièrement sur votre iPhone. Smart Capture indique honnêtement tout repli ; True Super Resolution ne publie que les résultats validés par ses contrôles d’authenticité.',
    soon: 'Bientôt sur l’App Store',
    support: 'Obtenir de l’aide',
    note: 'Conçu pour les systèmes photo arrière compatibles d’iPhone — du capteur unique aux téléobjectifs Pro.',
    chipOne: 'première passe',
    chipTwo: 'capture native',
    workflowEyebrow: 'Caméra native. Calcul rigoureux.',
    workflowTitle: 'Une façon plus nette de voir plus loin.',
    workflowBody: 'SuperPixel exploite l’optique physique disponible sur votre iPhone, puis ajoute une reconstruction multi-images encadrée au lieu de faire passer un recadrage pour un zoom optique.',
    features: [
      ['01', 'Capturer une vraie rafale', 'Le JPG utilise les frameworks caméra Apple et l’objectif physique choisi ; le Bayer RAW n’est proposé que s’il est pris en charge par cet objectif.'],
      ['02', 'Reconstruire, pas simplement agrandir', 'Seuls les résultats multi-images validés par les contrôles formels d’authenticité reçoivent l’étiquette True Super Resolution.'],
      ['03', 'Choisir la finition finale', 'Les fusions éligibles peuvent activer le débruitage ou l’amélioration IA locale. En cas d’échec strict, une source mono-image vérifiée peut proposer séparément une récupération IA 2× ou un débruitage simple.'],
      ['04', 'États de résultat honnêtes', 'L’app distingue fusion authentique, repli mono-image, repli multi-images, récupération IA mono-image et amélioration neurale. EXIF et GPS suivent vos réglages.'],
    ],
    reachEyebrow: 'Pour les appareils photo iPhone compatibles',
    reachTitle: 'Portée calculée sur Air.\nTéléobjectif physique d’abord sur Pro.',
    reachBody: 'Sur les iPhone sans téléobjectif physique, SuperPixel exploite les preuves multi-images pour améliorer les vues 2×–4× lorsque la scène le permet. Sur Pro, il privilégie d’abord l’objectif physique disponible.',
    rawTitle: 'Bayer RAW si l’objectif physique l’expose. JPG sinon.',
    rawBody: 'SuperPixel vérifie l’objectif physique au moment de la prise. Smart Capture peut utiliser le JPG quand le RAW est indisponible. True Super Resolution ne renomme jamais un repli en résultat authentique.',
    privacyEyebrow: 'Confidentiel par conception',
    privacyTitle: 'Vos photos restent sur votre iPhone.',
    privacyBody: 'Capture, alignement, reconstruction MFSR, amélioration IA optionnelle et export s’exécutent localement. Aucun compte, traceur publicitaire ni serveur photo.',
    privacyLink: 'Lire la politique de confidentialité',
    footer: 'Tous droits réservés.',
    coreStatement: 'Déclaration clé',
    stillNeedHelp: 'Besoin d’aide supplémentaire ? Contactez directement le développeur.',
    emailSupport: 'Écrire au support',
    onThisPage: 'Sur cette page',
    docNotice: 'La navigation est affichée en français. Le texte complet des pages d’assistance et mentions légales est présenté en anglais comme référence.',
  },
  it: {
    navOverview: 'Panoramica',
    navFeatures: 'Funzioni',
    navSupport: 'Supporto',
    navPrivacy: 'Privacy',
    navTerms: 'Termini',
    navLicenses: 'Licenze',
    eyebrow: 'Teleobiettivo computazionale',
    title: 'Cogli più dettagli.\nDal tuo iPhone.',
    lede: 'Celvion SuperPixel acquisisce più osservazioni e le elabora interamente sul tuo iPhone. Smart Capture segnala con trasparenza ogni fallback; True Super Resolution pubblica solo i risultati che superano i controlli di autenticità.',
    soon: 'In arrivo su App Store',
    support: 'Ottieni supporto',
    note: 'Progettata per i sistemi fotocamera posteriori iPhone supportati — dai modelli a lente singola ai teleobiettivi Pro.',
    chipOne: 'primo passaggio',
    chipTwo: 'cattura nativa',
    workflowEyebrow: 'Fotocamera nativa. Calcolo rigoroso.',
    workflowTitle: 'Un modo più nitido di arrivare lontano.',
    workflowBody: 'SuperPixel utilizza la lente fisica disponibile sul tuo iPhone, aggiungendo una ricostruzione multi-frame rigorosa invece di spacciare un ritaglio per zoom ottico.',
    features: [
      ['01', 'Acquisisci una vera sequenza', 'JPG utilizza i framework fotocamera Apple e l’obiettivo fisico scelto; Bayer RAW è offerto solo quando quella lente lo supporta.'],
      ['02', 'Ricostruisci, non ingrandire soltanto', 'Solo i risultati multi-frame che superano i controlli formali di autenticità sono etichettati True Super Resolution.'],
      ['03', 'Scegli la rifinitura finale', 'Le fusioni idonee possono usare denoise o miglioramento IA locale. Se la fusione rigida fallisce, una sorgente mono-frame verificata può offrire separatamente recupero IA 2× o denoise.'],
      ['04', 'Stati risultato trasparenti', 'L’app distingue fusione autentica, fallback singolo o multi-frame, recupero IA mono-frame e miglioramento neurale. EXIF e GPS seguono le impostazioni.'],
    ],
    reachEyebrow: 'Per fotocamere iPhone compatibili',
    reachTitle: 'Portata computazionale su Air.\nTeleobiettivo fisico prima su Pro.',
    reachBody: 'Sui modelli iPhone senza teleobiettivo fisico, SuperPixel usa dati multi-frame per migliorare le viste 2×–4× quando la scena lo consente. Sui modelli Pro seleziona prima la lente fisica disponibile.',
    rawTitle: 'Bayer RAW quando la lente fisica lo espone. Altrimenti JPG.',
    rawBody: 'SuperPixel controlla la fotocamera fisica a runtime. Smart Capture può usare JPG se RAW non è disponibile. True Super Resolution non etichetta mai un fallback come risultato autentico.',
    privacyEyebrow: 'Privacy integrata',
    privacyTitle: 'Le tue foto restano sul tuo iPhone.',
    privacyBody: 'Scatto, allineamento, ricostruzione MFSR, miglioramento IA opzionale ed esportazione avvengono in locale. Nessun account, tracker pubblicitario o server fotografico.',
    privacyLink: 'Leggi l’informativa sulla privacy',
    footer: 'Tutti i diritti riservati.',
    coreStatement: 'Dichiarazione chiave',
    stillNeedHelp: 'Serve ancora aiuto? Contatta direttamente lo sviluppatore.',
    emailSupport: 'Invia email al supporto',
    onThisPage: 'In questa pagina',
    docNotice: 'La navigazione è in italiano. Il testo completo delle pagine di supporto e note legali è visualizzato in inglese come riferimento.',
  },
  es: {
    navOverview: 'Inicio',
    navFeatures: 'Funciones',
    navSupport: 'Soporte',
    navPrivacy: 'Privacidad',
    navTerms: 'Términos',
    navLicenses: 'Licencias',
    eyebrow: 'Teleobjetivo computacional',
    title: 'Captura más detalle.\nDesde tu iPhone.',
    lede: 'Celvion SuperPixel captura múltiples observaciones y las procesa por completo en tu iPhone. Smart Capture etiqueta con honestidad cualquier alternativa; True Super Resolution solo publica resultados que superan sus comprobaciones de autenticidad.',
    soon: 'Próximamente en el App Store',
    support: 'Obtener soporte',
    note: 'Diseñada para sistemas de cámara trasera compatibles en iPhone, desde modelos de una lente hasta teleobjetivos Pro.',
    chipOne: 'primera pasada',
    chipTwo: 'captura nativa',
    workflowEyebrow: 'Cámara nativa. Cálculo riguroso.',
    workflowTitle: 'Una forma más nítida de llegar más lejos.',
    workflowBody: 'SuperPixel aprovecha la lente física disponible en tu iPhone y aplica reconstrucción multifotograma acotada en lugar de disfrazar un recorte de zoom óptico.',
    features: [
      ['01', 'Captura una ráfaga real', 'JPG usa los frameworks de cámara de Apple y la lente física seleccionada; Bayer RAW solo se ofrece cuando esa lente declara soporte.'],
      ['02', 'Reconstruye, no solo amplía', 'Solo los resultados multifotograma que pasan las verificaciones formales de autenticidad se etiquetan como True Super Resolution.'],
      ['03', 'Elige el acabado final', 'Las fusiones elegibles admiten reducción de ruido o mejora IA en el dispositivo. Si falla la fusión estricta, una fuente verificada de un fotograma ofrece aparte recuperación IA 2× o denoise.'],
      ['04', 'Estados de resultado transparentes', 'La app distingue fusión auténtica, alternativa de un fotograma o varios, recuperación IA de un fotograma y mejora neuronal. EXIF y GPS se exportan según tu ajuste.'],
    ],
    reachEyebrow: 'Para cámaras compatibles de iPhone',
    reachTitle: 'Alcance computacional en Air.\nTeleobjetivo físico primero en Pro.',
    reachBody: 'En iPhone sin teleobjetivo físico, SuperPixel emplea evidencia multifotograma para mejorar vistas 2×–4× cuando la escena lo permite. En modelos Pro elige primero la lente física disponible.',
    rawTitle: 'Bayer RAW cuando la lente física lo ofrece. JPG en caso contrario.',
    rawBody: 'SuperPixel comprueba la cámara física en tiempo real. Smart Capture usa JPG si no hay RAW. True Super Resolution nunca reetiqueta una alternativa como resultado auténtico.',
    privacyEyebrow: 'Privacidad por diseño',
    privacyTitle: 'Tus fotos permanecen en tu iPhone.',
    privacyBody: 'Captura, alineación, reconstrucción MFSR, mejora IA opcional y exportación ocurren en local. Sin cuenta, rastreadores ni servidor de fotos.',
    privacyLink: 'Leer la política de privacidad',
    footer: 'Todos los derechos reservados.',
    coreStatement: 'Declaración clave',
    stillNeedHelp: '¿Aún necesitas ayuda? Contacta directamente con el desarrollador.',
    emailSupport: 'Enviar correo a soporte',
    onThisPage: 'En esta página',
    docNotice: 'La navegación está en español. El texto completo de soporte y documentos legales se muestra en inglés como referencia.',
  },
  de: {
    navOverview: 'Übersicht',
    navFeatures: 'Funktionen',
    navSupport: 'Support',
    navPrivacy: 'Datenschutz',
    navTerms: 'Bedingungen',
    navLicenses: 'Lizenzen',
    eyebrow: 'Computergestützte Tele-Kamera',
    title: 'Mehr Details sehen.\nMit deinem iPhone.',
    lede: 'Celvion SuperPixel erfasst mehrere Aufnahmen und verarbeitet sie vollständig auf deinem iPhone. Smart Capture kennzeichnet jeden Fallback ehrlich; True Super Resolution veröffentlicht nur Ergebnisse nach formaler Echtheitsprüfung.',
    soon: 'Bald im App Store',
    support: 'Support erhalten',
    note: 'Entwickelt für unterstützte iPhone-Rückkameras — von Einzelkamera-Modellen bis zu Pro-Teleobjektiven.',
    chipOne: 'erster Durchlauf',
    chipTwo: 'native Aufnahme',
    workflowEyebrow: 'Native Kamera. Ernsthafte Berechnung.',
    workflowTitle: 'Klarer in die Ferne reichen.',
    workflowBody: 'SuperPixel nutzt zuerst das echte physische Objektiv deines iPhones und ergänzt klar begrenzte Multi-Frame-Rekonstruktion, statt einen Zuschnitt als optischen Zoom auszugeben.',
    features: [
      ['01', 'Echte Bildserie aufnehmen', 'JPG nutzt Apples Kamera-Frameworks und die gewählte physische Linse; Bayer RAW wird nur angeboten, wenn die Linse es unterstützt.'],
      ['02', 'Rekonstruieren, nicht nur skalieren', 'Nur Multi-Frame-Ergebnisse, welche die formalen Echtheitsprüfungen bestehen, tragen die Kennzeichnung True Super Resolution.'],
      ['03', 'Finales Finish wählen', 'Geeignete Fusionen erlauben optionales On-Device-KI-Denoising oder Verbesserung. Scheitert die strikte Fusion, bietet eine geprüfte Einzelaufnahme separat 2× KI-Wiederherstellung oder Denoise.'],
      ['04', 'Ehrliche Ergebnisstatus', 'Die App unterscheidet echte Fusion, Einzelbild- oder Multi-Frame-Fallback, Einzelbild-KI-Wiederherstellung und neuronale Optimierung. EXIF und GPS folgen deiner Einstellung.'],
    ],
    reachEyebrow: 'Für unterstützte iPhone-Kamerasysteme',
    reachTitle: 'Berechnete Reichweite auf Air.\nPhysisches Tele zuerst auf Pro.',
    reachBody: 'Auf iPhones ohne physisches Tele nutzt SuperPixel Multi-Frame-Informationen für 2×–4× Ansichten, wenn die Szene es zulässt. Auf Pro-Modellen wählt es zuerst die physische Linse.',
    rawTitle: 'Bayer RAW, wenn die physische Linse es bietet. Sonst JPG.',
    rawBody: 'SuperPixel prüft das gewählte Objektiv zur Laufzeit. Smart Capture kann JPG nutzen, wenn RAW fehlt. True Super Resolution kennzeichnet Fallbacks niemals als echte Fusion.',
    privacyEyebrow: 'Datenschutz ab Werk',
    privacyTitle: 'Deine Fotos bleiben auf deinem iPhone.',
    privacyBody: 'Aufnahme, Ausrichtung, MFSR-Rekonstruktion, optionale KI-Optimierung und Export erfolgen lokal. Kein Konto, kein Werbe-Tracker, kein Fotoserver.',
    privacyLink: 'Datenschutzerklärung lesen',
    footer: 'Alle Rechte vorbehalten.',
    coreStatement: 'Kernaussage',
    stillNeedHelp: 'Noch Fragen? Kontaktiere den Entwickler direkt.',
    emailSupport: 'Support-E-Mail senden',
    onThisPage: 'Auf dieser Seite',
    docNotice: 'Die Navigation wird auf Deutsch angezeigt. Der vollständige Text der Support- und Rechtsseiten erscheint als englische Referenzfassung.',
  },
  ru: {
    navOverview: 'Обзор',
    navFeatures: 'Функции',
    navSupport: 'Поддержка',
    navPrivacy: 'Приватность',
    navTerms: 'Условия',
    navLicenses: 'Лицензии',
    eyebrow: 'Вычислительный телеобъектив',
    title: 'Больше деталей.\nС вашего iPhone.',
    lede: 'Celvion SuperPixel делает серию наблюдений и полностью обрабатывает их на iPhone. Smart Capture честно помечает запасной режим; True Super Resolution публикует только кадры, прошедшие проверку подлинности.',
    soon: 'Скоро в App Store',
    support: 'Поддержка',
    note: 'Создано для совместимых тыльных камер iPhone — от однокамерных моделей до Pro-телеобъективов.',
    chipOne: 'первый проход',
    chipTwo: 'нативный захват',
    workflowEyebrow: 'Нативная камера. Серьёзные вычисления.',
    workflowTitle: 'Чёткий способ приблизить далёкое.',
    workflowBody: 'SuperPixel задействует физическую камеру iPhone и добавляет строго ограниченную многокадровую реконструкцию вместо выдачи цифрового кропа за оптический зум.',
    features: [
      ['01', 'Реальная серия кадров', 'JPG использует фреймворки камеры Apple и выбранный физический объектив; Bayer RAW доступен только при аппаратной поддержке линзы.'],
      ['02', 'Реконструкция, а не просто масштаб', 'Только многокадровые результаты, прошедшие формальные проверки подлинности, получают метку True Super Resolution.'],
      ['03', 'Выбор финальной обработки', 'Подходящие результаты слияния поддерживают локальное ИИ-шумоподавление или улучшение. При сбое строгой съёмки проверенный одиночный кадр отдельно предлагает 2× ИИ-восстановление или шумоподавление.'],
      ['04', 'Честные статусы результата', 'Приложение разделяет подлинное слияние, однокадровый и многокадровый откат, однокадровое ИИ-восстановление и нейроулучшение. EXIF и GPS сохраняются по настройкам.'],
    ],
    reachEyebrow: 'Для совместимых камер iPhone',
    reachTitle: 'Вычислительное приближение на Air.\nСначала физический телеобъектив на Pro.',
    reachBody: 'На моделях без физического телеобъектива SuperPixel использует многокадровые данные для улучшения 2×–4×. На моделях Pro сначала выбирается физическая линза.',
    rawTitle: 'Bayer RAW при поддержке объектива. Иначе — JPG.',
    rawBody: 'SuperPixel проверяет выбранный физический объектив на лету. Smart Capture может использовать JPG без RAW. True Super Resolution никогда не подменяет запасной результат подлинным.',
    privacyEyebrow: 'Приватность по замыслу',
    privacyTitle: 'Ваши фото остаются на iPhone.',
    privacyBody: 'Съёмка, выравнивание, реконструкция MFSR, опциональное ИИ-улучшение и экспорт выполняются локально. Без аккаунта, трекеров и серверов.',
    privacyLink: 'Читать политику конфиденциальности',
    footer: 'Все права защищены.',
    coreStatement: 'Ключевое положение',
    stillNeedHelp: 'Остались вопросы? Напишите разработчику напрямую.',
    emailSupport: 'Написать в поддержку',
    onThisPage: 'На этой странице',
    docNotice: 'Навигация отображается на русском языке. Полный текст разделов поддержки и юридических документов представлен на английском языке.',
  },
  ja: {
    navOverview: '概要',
    navFeatures: '機能',
    navSupport: 'サポート',
    navPrivacy: 'プライバシー',
    navTerms: '利用規約',
    navLicenses: 'ライセンス',
    eyebrow: 'コンピュテーショナル望遠カメラ',
    title: '手元の iPhone で、\nさらに細部まで。',
    lede: 'Celvion SuperPixel は複数回の観測を連続取得し、すべてを iPhone 本体で処理します。「Smart Capture」はフォールバックを誠実に表示し、「True Super Resolution」は真正性検証を通過した結果のみを公開します。',
    soon: 'App Store で近日公開',
    support: 'サポートを見る',
    note: 'シングルカメラ機種から Pro 望遠ハードウェアまで、対応 iPhone 背面カメラ向けに設計。',
    chipOne: '初回候補',
    chipTwo: 'ネイティブ撮影',
    workflowEyebrow: 'ネイティブカメラ、妥協のない計算。',
    workflowTitle: 'もっと鮮明に、遠くへ届く。',
    workflowBody: 'iPhone の物理レンズを活かしつつ、単なる切り抜きを光学ズームに見せかけるのではなく、境界を定めたマルチフレーム再構成を行います。',
    features: [
      ['01', 'リアルな連写取得', 'JPG は Apple 標準カメラフレームワークと選択した物理レンズを使用。Bayer RAW はレンズが対応を報告した場合のみ提供します。'],
      ['02', '拡大ではなく再構成', '正式な真正性チェックを通過したマルチフレーム結果のみに True Super Resolution ラベルを付与します。'],
      ['03', '仕上げを自分で選択', '条件を満たす融合結果には任意の端末内 AI ノイズ除去・強化を適用可能。厳密融合が失敗しても検証済み単写があれば別枠で 2× AI 救済やノイズ除去を選べます。'],
      ['04', '正直な結果ステータス', '真正融合・単写フォールバック・複数枚フォールバック・単写 AI 救済・ニューラル強化を明確に区別。EXIF / GPS は設定通りに書き出します。'],
    ],
    reachEyebrow: '対応 iPhone カメラシステム向け',
    reachTitle: 'Air はマルチフレーム計算、\nPro は物理望遠を最優先。',
    reachBody: '物理望遠を持たない iPhone ではシーンが許す範囲で 2×–4× を多フレーム情報で改善。Pro 機種ではまず物理レンズを選択したうえで再構成します。',
    rawTitle: '物理レンズが対応すれば Bayer RAW、そうでなければ JPG。',
    rawBody: '実行時に物理カメラを確認します。RAW 非対応時は Smart Capture で JPG を使用可能。True Super Resolution がフォールバックを真正結果として偽装することはありません。',
    privacyEyebrow: '設計段階からのプライバシー',
    privacyTitle: '写真はすべて iPhone 内に留まります。',
    privacyBody: '撮影、位置合わせ、MFSR 再構成、任意の AI 強化、書き出しはすべてローカル完結。アカウント・広告トラッカー・写真サーバー不要。',
    privacyLink: 'プライバシーポリシーを読む',
    footer: 'All rights reserved.',
    coreStatement: '基本方針',
    stillNeedHelp: '解決しない場合は開発者へ直接ご連絡ください。',
    emailSupport: 'サポートにメール',
    onThisPage: 'このページの内容',
    docNotice: 'ナビゲーションは日本語で表示しています。サポートおよび法的文書の本文は参照用の英語版を表示しています。',
  },
  ko: {
    navOverview: '개요',
    navFeatures: '기능',
    navSupport: '지원',
    navPrivacy: '개인정보',
    navTerms: '이용약관',
    navLicenses: '라이선스',
    eyebrow: '컴퓨테이셔널 망원 카메라',
    title: '손안의 iPhone으로,\n더 선명한 디테일을.',
    lede: 'Celvion SuperPixel은 여러 관측 프레임을 연속 촬영해 전 과정을 iPhone 본체에서 처리합니다. Smart Capture는 대체 결과를 정직하게 표시하며, True Super Resolution은 진위 검증을 통과한 결과만 발행합니다.',
    soon: 'App Store 출시 예정',
    support: '지원 받기',
    note: '싱글 카메라 모델부터 Pro 망원 하드웨어까지 지원 iPhone 후면 카메라 시스템을 위해 설계되었습니다.',
    chipOne: '1차 후보',
    chipTwo: '네이티브 촬영',
    workflowEyebrow: '네이티브 카메라 · 정교한 연산',
    workflowTitle: '더 선명한 방식으로 더 멀리.',
    workflowBody: 'iPhone의 실제 물리 렌즈를 우선 사용한 뒤, 단순 크롭을 광학 줌처럼 꾸미지 않고 명확한 경계의 다중 프레임 재구성을 더합니다.',
    features: [
      ['01', '실제 다중 프레임 촬영', 'JPG는 Apple 카메라 프레임워크와 선택한 물리 렌즈를 사용하며, Bayer RAW는 해당 렌즈가 지원할 때만 제공합니다.'],
      ['02', '단순 확대가 아닌 재구성', '공식 진위 검증을 통과한 다중 프레임 결과에만 True Super Resolution 라벨을 부여합니다.'],
      ['03', '최종 마무리는 직접 선택', '조건을 충족한 융합 결과에 온디바이스 AI 노이즈 제거·향상을 선택 적용할 수 있습니다. 엄격 융합 실패 시 검증된 단일 프레임에서 별도 2× AI 복구 또는 노이즈 제거를 제공합니다.'],
      ['04', '투명한 결과 상태 표기', '진정 융합, 단일/다중 프레임 폴백, 단일 프레임 AI 복구, 신경망 향상을 명확히 구분하며 EXIF와 GPS는 설정에 따라 내보냅니다.'],
    ],
    reachEyebrow: '지원 iPhone 카메라 시스템용',
    reachTitle: 'Air는 다중 프레임 연산,\nPro는 물리 망원 우선.',
    reachBody: '물리 망원이 없는 iPhone에서는 장면 조건이 맞을 때 다중 프레임 정보로 2×–4× 연산 화각을 개선합니다. Pro 모델은 사용 가능한 물리 렌즈를 먼저 선택합니다.',
    rawTitle: '물리 렌즈가 지원하면 Bayer RAW, 아니면 JPG.',
    rawBody: '실행 시점에 물리 카메라를 확인합니다. RAW를 쓸 수 없으면 Smart Capture가 JPG를 사용하며, True Super Resolution은 폴백 결과를 진정 초해상도로 재표기하지 않습니다.',
    privacyEyebrow: '설계부터 프라이버시 우선',
    privacyTitle: '사진은 언제나 iPhone 안에 남습니다.',
    privacyBody: '촬영, 정렬, MFSR 재구성, 선택형 AI 향상, 내보내기가 모두 로컬에서 실행됩니다. 계정, 광고 추적기, 개발자 사진 서버가 없습니다.',
    privacyLink: '개인정보 처리방침 읽기',
    footer: 'All rights reserved.',
    coreStatement: '핵심 안내',
    stillNeedHelp: '추가 도움이 필요하신가요? 개발자에게 직접 문의하세요.',
    emailSupport: '지원 이메일 보내기',
    onThisPage: '이 페이지 목차',
    docNotice: '내비게이션은 한국어로 표시됩니다. 지원 및 법률 문서의 전문은 영문 기준본으로 제공됩니다.',
  },
};
