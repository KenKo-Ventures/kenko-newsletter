
import React from 'react';
import { NewsletterSection } from '../types';

interface Props {
    data: NewsletterSection;
    language: 'en' | 'ar';
}

// KenKo Brand Colors
const COLORS = {
    black: '#000000',
    white: '#FFFFFF',
    orange: '#f9a24f',
    coral: '#f26c55',
    red: '#ee4323',
    dark: '#0a0a0a',
    card: '#121212',
    zinc900: '#18181b',
    zinc800: '#27272a',
    zinc700: '#3f3f46',
    gray400: '#a1a1aa',
    gray500: '#71717a',
};

const LABELS = {
    en: {
        weeklyReport: "KenKo Weekly Report",
        innovationDeepDive: "MENA Innovation Deep Dive",
        footer: "KenKo Weekly Report • Built for Innovators",
        macroSnapshot: "Macro Snapshot",
        thisWeek: "This Week in MENA Innovation",
        globalSnapshot: "Global Snapshot",
        beyondMena: "What Matters Beyond MENA",
        whyMenaCares: "Why MENA Should Care",
        fundingTracker: "Funding Tracker",
        keyRounds: "Key Rounds & Signals",
        startupSpotlight: "Startup Spotlight",
        risingStar: "Rising Star",
        techIn60: "Tech in 60 Seconds",
        whyItMatters: "Why It Matters",
        kenkoTakeaway: "KenKo Takeaway",
        opportunityBoard: "Opportunity Board",
        highLeverage: "High-Leverage Programs",
        deadline: "Deadline",
        videoOfWeek: "Video of the Week",
        watchVideo: "Watch on YouTube",
        theProblem: "The Problem",
        theSolution: "The Solution",
        traction: "Traction",
        whyKenko: "Why KenKo Chose Them",
        backedBy: "Backed by",
        readMore: "Read More →",
        applyNow: "Apply Now →",
        learnMore: "Learn More →"
    },
    ar: {
        weeklyReport: "تقرير كينكو الأسبوعي",
        innovationDeepDive: "تعمق في ابتكارات الشرق الأوسط",
        footer: "تقرير كينكو الأسبوعي • صُنع للمبتكرين",
        macroSnapshot: "نظرة عامة على السوق",
        thisWeek: "ابتكارات هذا الأسبوع في المنطقة",
        globalSnapshot: "نظرة عالمية",
        beyondMena: "ما يهم خارج منطقة الشرق الأوسط",
        whyMenaCares: "لماذا يجب أن تهتم المنطقة",
        fundingTracker: "تتبع التمويل",
        keyRounds: "جولات استثمارية وإشارات",
        startupSpotlight: "شركة تحت الضوء",
        risingStar: "نجم صاعد",
        techIn60: "التكنولوجيا في 60 ثانية",
        whyItMatters: "لماذا هذا مهم؟",
        kenkoTakeaway: "رؤية كينكو",
        opportunityBoard: "لوحة الفرص",
        highLeverage: "برامج عالية التأثير",
        deadline: "الموعد النهائي",
        videoOfWeek: "فيديو الأسبوع",
        watchVideo: "شاهد على يوتيوب",
        theProblem: "المشكلة",
        theSolution: "الحل",
        traction: "الإنجازات والأرقام",
        whyKenko: "لماذا اختارتها كينكو",
        backedBy: "بدعم من",
        readMore: "اقرأ المزيد ←",
        applyNow: "قدم الآن ←",
        learnMore: "اعرف المزيد ←"
    }
};

// Email-safe inline styles
const styles = {
    container: {
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: COLORS.black,
        fontFamily: 'Arial, Helvetica, sans-serif',
        color: COLORS.white,
    },
    header: {
        background: `linear-gradient(to right, ${COLORS.orange}, ${COLORS.red})`,
        padding: '4px',
    },
    headerInner: {
        backgroundColor: COLORS.black,
        padding: '32px 24px',
    },
    sectionTitle: {
        fontSize: '10px',
        color: COLORS.orange,
        fontWeight: 'bold',
        textTransform: 'uppercase' as const,
        letterSpacing: '2px',
        marginBottom: '8px',
    },
    mainTitle: {
        fontSize: '28px',
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: '12px',
        lineHeight: '1.2',
    },
    dateText: {
        fontSize: '14px',
        color: COLORS.gray400,
    },
    content: {
        padding: '24px',
    },
    section: {
        marginBottom: '32px',
    },
    sectionHeader: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: '4px',
    },
    sectionSubtitle: {
        fontSize: '12px',
        color: COLORS.gray500,
        marginBottom: '16px',
    },
    card: {
        backgroundColor: COLORS.zinc900,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
    },
    badge: {
        display: 'inline-block',
        fontSize: '10px',
        fontWeight: 'bold',
        textTransform: 'uppercase' as const,
        padding: '2px 8px',
        borderRadius: '4px',
        marginRight: '8px',
        marginBottom: '8px',
    },
    orangeBadge: {
        backgroundColor: 'rgba(249, 162, 79, 0.1)',
        color: COLORS.orange,
        border: `1px solid rgba(249, 162, 79, 0.2)`,
    },
    redBadge: {
        backgroundColor: 'rgba(242, 108, 85, 0.1)',
        color: COLORS.coral,
        border: `1px solid rgba(242, 108, 85, 0.2)`,
    },
    cardTitle: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: '4px',
    },
    cardText: {
        fontSize: '14px',
        color: COLORS.gray400,
        lineHeight: '1.5',
    },
    fundingCard: {
        backgroundColor: COLORS.zinc900,
        borderLeft: `4px solid ${COLORS.coral}`,
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
    },
    fundingMeta: {
        fontSize: '12px',
        color: COLORS.orange,
        marginTop: '4px',
    },
    investorBadge: {
        fontSize: '11px',
        color: COLORS.gray400,
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: '4px 8px',
        borderRadius: '4px',
        display: 'inline-block',
    },
    spotlightCard: {
        backgroundColor: COLORS.zinc900,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '12px',
        padding: '24px',
    },
    spotlightLogo: {
        width: '48px',
        height: '48px',
        backgroundColor: COLORS.white,
        borderRadius: '8px',
        color: COLORS.black,
        fontWeight: 'bold',
        fontSize: '20px',
        textAlign: 'center' as const,
        lineHeight: '48px',
        display: 'inline-block',
        marginRight: '12px',
    },
    spotlightName: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: COLORS.white,
    },
    spotlightCountry: {
        fontSize: '12px',
        color: COLORS.gray400,
    },
    fieldLabel: {
        fontSize: '10px',
        color: COLORS.gray500,
        textTransform: 'uppercase' as const,
        letterSpacing: '1px',
        marginBottom: '4px',
    },
    fieldValue: {
        fontSize: '14px',
        color: COLORS.gray400,
        marginBottom: '12px',
        lineHeight: '1.5',
    },
    takeawayBox: {
        backgroundColor: 'rgba(249, 162, 79, 0.1)',
        border: `1px solid rgba(249, 162, 79, 0.3)`,
        borderRadius: '8px',
        padding: '12px',
        marginTop: '12px',
    },
    opportunityCard: {
        backgroundColor: COLORS.zinc900,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
    },
    videoSection: {
        backgroundColor: COLORS.zinc900,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '12px',
        overflow: 'hidden',
    },
    videoThumb: {
        width: '100%',
        height: 'auto',
        display: 'block',
    },
    videoInfo: {
        padding: '16px',
    },
    youtubeButton: {
        display: 'inline-block',
        backgroundColor: '#cc0000',
        color: COLORS.white,
        padding: '10px 20px',
        borderRadius: '6px',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '14px',
        marginTop: '12px',
    },
    quote: {
        textAlign: 'center' as const,
        padding: '24px',
    },
    quoteText: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: '12px',
        lineHeight: '1.4',
    },
    quoteAuthor: {
        fontSize: '14px',
        color: COLORS.coral,
    },
    footer: {
        backgroundColor: COLORS.black,
        borderTop: `1px solid ${COLORS.zinc900}`,
        padding: '24px',
        textAlign: 'center' as const,
        fontSize: '10px',
        color: COLORS.gray500,
        textTransform: 'uppercase' as const,
        letterSpacing: '2px',
    },
    globalCard: {
        backgroundColor: COLORS.zinc900,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
    },
    whyMenaBox: {
        backgroundColor: COLORS.dark,
        border: `1px solid ${COLORS.zinc800}`,
        borderRadius: '6px',
        padding: '12px',
        marginTop: '12px',
    },
    ctaButton: {
        display: 'inline-block',
        backgroundColor: COLORS.orange,
        color: COLORS.black,
        padding: '10px 20px',
        borderRadius: '6px',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '13px',
        marginTop: '12px',
    },
    ctaButtonSecondary: {
        display: 'inline-block',
        backgroundColor: COLORS.zinc800,
        color: COLORS.orange,
        border: `1px solid ${COLORS.zinc700}`,
        padding: '8px 16px',
        borderRadius: '6px',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '12px',
        marginTop: '12px',
    },
};

const EmailNewsletterView: React.FC<Props> = ({ data, language }) => {
    const isRTL = language === 'ar';
    const txt = LABELS[language];
    const textAlign = isRTL ? 'right' : 'left';

    return (
        <table
            width="100%"
            cellPadding="0"
            cellSpacing="0"
            style={{ backgroundColor: COLORS.black }}
        >
            <tbody>
                <tr>
                    <td align="center">
                        <table
                            width="600"
                            cellPadding="0"
                            cellSpacing="0"
                            style={styles.container}
                            dir={isRTL ? 'rtl' : 'ltr'}
                        >
                            <tbody>
                                {/* Header */}
                                <tr>
                                    <td style={styles.header}>
                                        <table width="100%" cellPadding="0" cellSpacing="0">
                                            <tbody>
                                                <tr>
                                                    <td style={styles.headerInner}>
                                                        <div style={{ ...styles.sectionTitle, textAlign }}>{txt.weeklyReport}</div>
                                                        <div style={{ ...styles.mainTitle, textAlign }}>{txt.innovationDeepDive}</div>
                                                        <div style={{ ...styles.dateText, textAlign }}>📅 {data.weekOf}</div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>

                                {/* Content */}
                                <tr>
                                    <td style={styles.content}>

                                        {/* Intro */}
                                        {data.introText && (
                                            <div style={{
                                                ...styles.section,
                                                borderLeft: isRTL ? 'none' : `4px solid ${COLORS.orange}`,
                                                borderRight: isRTL ? `4px solid ${COLORS.orange}` : 'none',
                                                paddingLeft: isRTL ? '0' : '16px',
                                                paddingRight: isRTL ? '16px' : '0',
                                                fontStyle: 'italic',
                                                fontSize: '16px',
                                                color: COLORS.white,
                                                textAlign,
                                            }}>
                                                {data.introText}
                                            </div>
                                        )}

                                        {/* 1. Macro Snapshot */}
                                        <div style={styles.section}>
                                            <div style={{ ...styles.sectionHeader, textAlign }}>📈 {txt.macroSnapshot}</div>
                                            <div style={{ ...styles.sectionSubtitle, textAlign }}>{txt.thisWeek}</div>

                                            {data.macroSnapshot.items.map((item, idx) => (
                                                <div key={idx} style={{ ...styles.card, textAlign }}>
                                                    <span style={{ ...styles.badge, ...styles.orangeBadge }}>{item.country}</span>
                                                    <span style={{ ...styles.badge, ...styles.redBadge }}>{item.category}</span>
                                                    <div style={styles.cardTitle}>{item.headline}</div>
                                                    <div style={styles.cardText}>{item.description}</div>
                                                    {item.sourceUrl && (
                                                        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButtonSecondary}>
                                                            {txt.readMore}
                                                        </a>
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        {/* 2. Global Snapshot */}
                                        {data.globalSnapshot?.items && data.globalSnapshot.items.length > 0 && (
                                            <div style={styles.section}>
                                                <div style={{ ...styles.sectionHeader, textAlign }}>🌍 {txt.globalSnapshot}</div>
                                                <div style={{ ...styles.sectionSubtitle, textAlign }}>{txt.beyondMena}</div>

                                                {data.globalSnapshot.items.map((item, idx) => (
                                                    <div key={idx} style={{ ...styles.globalCard, textAlign }}>
                                                        <span style={{ ...styles.badge, ...styles.orangeBadge }}>{item.topic}</span>
                                                        <div style={styles.cardTitle}>{item.headline}</div>
                                                        <div style={styles.whyMenaBox}>
                                                            <div style={{ ...styles.fieldLabel, color: COLORS.coral }}>{txt.whyMenaCares}</div>
                                                            <div style={styles.cardText}>{item.whyMenaCares}</div>
                                                        </div>
                                                        {item.sourceUrl && (
                                                            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButtonSecondary}>
                                                                {txt.readMore}
                                                            </a>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* 3. Funding Tracker */}
                                        <div style={styles.section}>
                                            <div style={{ ...styles.sectionHeader, textAlign }}>💰 {txt.fundingTracker}</div>
                                            <div style={{ ...styles.sectionSubtitle, textAlign }}>{txt.keyRounds}</div>

                                            {data.fundingTracker.items.map((item, idx) => (
                                                <div key={idx} style={{
                                                    ...styles.fundingCard,
                                                    borderLeft: isRTL ? 'none' : `4px solid ${COLORS.coral}`,
                                                    borderRight: isRTL ? `4px solid ${COLORS.coral}` : 'none',
                                                    textAlign
                                                }}>
                                                    <div style={styles.cardTitle}>{item.name} | {item.country}</div>
                                                    <div style={styles.fundingMeta}>{item.amount} • {item.stage} • {item.sector}</div>
                                                    <div style={{ ...styles.investorBadge, marginTop: '8px', marginBottom: '8px' }}>
                                                        {txt.backedBy}: {item.investors}
                                                    </div>
                                                    <div style={styles.cardText}>{item.description}</div>
                                                    {item.sourceUrl && (
                                                        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButtonSecondary}>
                                                            {txt.readMore}
                                                        </a>
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        {/* 4. Startup Spotlight */}
                                        <div style={styles.section}>
                                            <div style={{ ...styles.sectionHeader, textAlign }}>💡 {txt.startupSpotlight}</div>
                                            <div style={{ ...styles.sectionSubtitle, textAlign }}>{txt.risingStar}</div>

                                            <div style={{ ...styles.spotlightCard, textAlign }}>
                                                <div style={{ marginBottom: '16px' }}>
                                                    <span style={styles.spotlightLogo}>{data.startupSpotlight.name.charAt(0)}</span>
                                                    <span style={styles.spotlightName}>{data.startupSpotlight.name}</span>
                                                    <div style={styles.spotlightCountry}>📍 {data.startupSpotlight.country}</div>
                                                </div>

                                                <div style={styles.fieldLabel}>{txt.theProblem}</div>
                                                <div style={styles.fieldValue}>{data.startupSpotlight.problem}</div>

                                                <div style={styles.fieldLabel}>{txt.theSolution}</div>
                                                <div style={styles.fieldValue}>{data.startupSpotlight.solution}</div>

                                                <div style={styles.fieldLabel}>{txt.traction}</div>
                                                <div style={styles.fieldValue}>{data.startupSpotlight.traction}</div>

                                                <div style={{ ...styles.card, backgroundColor: COLORS.dark }}>
                                                    <div style={{ ...styles.fieldLabel, color: COLORS.orange }}>{txt.whyKenko}</div>
                                                    <div style={styles.cardText}>{data.startupSpotlight.whyChosen}</div>
                                                </div>

                                                <div style={styles.takeawayBox}>
                                                    <div style={{ ...styles.fieldLabel, color: COLORS.white }}>🎯 {txt.kenkoTakeaway}</div>
                                                    <div style={{ ...styles.cardText, color: COLORS.orange }}>{data.startupSpotlight.takeaway}</div>
                                                </div>
                                                {data.startupSpotlight.sourceUrl && (
                                                    <a href={data.startupSpotlight.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButton}>
                                                        {txt.learnMore}
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        {/* 5. Tech Trends */}
                                        <div style={styles.section}>
                                            <div style={{ ...styles.sectionHeader, textAlign }}>🚀 {txt.techIn60}</div>
                                            <div style={{ ...styles.sectionSubtitle, textAlign }}>{data.techTrends.topic}</div>

                                            <div style={{ ...styles.card, textAlign }}>
                                                <div style={{ ...styles.cardTitle, marginBottom: '12px' }}>{data.techTrends.whatHappened}</div>

                                                <div style={styles.fieldLabel}>{txt.whyItMatters}</div>
                                                <div style={styles.fieldValue}>{data.techTrends.whyItMatters}</div>

                                                <div style={{ ...styles.fieldLabel, color: COLORS.coral }}>{txt.kenkoTakeaway}</div>
                                                <div style={{ ...styles.fieldValue, color: COLORS.white }}>{data.techTrends.kenkoTakeaway}</div>
                                                {data.techTrends.sourceUrl && (
                                                    <a href={data.techTrends.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButtonSecondary}>
                                                        {txt.readMore}
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        {/* 6. Opportunity Board */}
                                        <div style={styles.section}>
                                            <div style={{ ...styles.sectionHeader, textAlign }}>🎯 {txt.opportunityBoard}</div>
                                            <div style={{ ...styles.sectionSubtitle, textAlign }}>{txt.highLeverage}</div>

                                            {data.opportunityBoard.items.map((op, idx) => (
                                                <div key={idx} style={{ ...styles.opportunityCard, textAlign }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                        <span style={{ ...styles.badge, ...styles.orangeBadge, marginBottom: '0' }}>{op.type}</span>
                                                        <span style={{ fontSize: '11px', color: COLORS.gray500 }}>{txt.deadline}: {op.deadline}</span>
                                                    </div>
                                                    <div style={styles.cardTitle}>{op.name}</div>
                                                    <div style={styles.cardText}>{op.description}</div>
                                                    {op.sourceUrl && (
                                                        <a href={op.sourceUrl} target="_blank" rel="noopener noreferrer" style={styles.ctaButton}>
                                                            {txt.applyNow}
                                                        </a>
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        {/* 7. Video of the Week */}
                                        {data.videoOfWeek && (
                                            <div style={styles.section}>
                                                <div style={{ ...styles.sectionHeader, textAlign }}>🎬 {txt.videoOfWeek}</div>
                                                <div style={{ ...styles.sectionSubtitle, textAlign }}>{data.videoOfWeek.channel}</div>

                                                <div style={{ ...styles.videoSection, textAlign }}>
                                                    {/* YouTube Thumbnail */}
                                                    <a href={data.videoOfWeek.youtubeUrl} target="_blank" rel="noopener noreferrer">
                                                        <img
                                                            src={`https://img.youtube.com/vi/${data.videoOfWeek.embedId}/maxresdefault.jpg`}
                                                            alt={data.videoOfWeek.title}
                                                            style={styles.videoThumb}
                                                            width="600"
                                                        />
                                                    </a>

                                                    <div style={styles.videoInfo}>
                                                        <div style={styles.cardTitle}>{data.videoOfWeek.title}</div>
                                                        <div style={{ ...styles.cardText, color: COLORS.orange, marginBottom: '8px' }}>{data.videoOfWeek.channel}</div>

                                                        <div style={styles.whyMenaBox}>
                                                            <div style={{ ...styles.fieldLabel, color: COLORS.coral }}>{txt.whyItMatters}</div>
                                                            <div style={styles.cardText}>{data.videoOfWeek.whyMatters}</div>
                                                        </div>

                                                        <a href={data.videoOfWeek.youtubeUrl} target="_blank" rel="noopener noreferrer" style={styles.youtubeButton}>
                                                            ▶ {txt.watchVideo}
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* 8. Quote */}
                                        <div style={styles.quote}>
                                            <div style={{ fontSize: '32px', marginBottom: '12px' }}>❝</div>
                                            <div style={styles.quoteText}>"{data.quote.text}"</div>
                                            <div style={styles.quoteAuthor}>— {data.quote.author}</div>
                                        </div>

                                    </td>
                                </tr>

                                {/* Footer */}
                                <tr>
                                    <td style={styles.footer}>
                                        {txt.footer}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
            </tbody>
        </table>
    );
};

export default EmailNewsletterView;
