import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const escapeText = (text) =>
    text
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\n/g, '\\n');

const compactDate = (str) => str.replace(/-/g, '');

const nextDay = (str) => {
    const d = new Date(str + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
};

const stamp = () => new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

const buildIcs = (item) => {
    const summary = 'Recover $' + item.amount.toFixed(2) + ': ' + item.name;
    const description = item.type + ' payment from ' + item.date;
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//GroupSplit//EN',
        'BEGIN:VEVENT',
        'UID:' + item.id + '@groupsplit',
        'DTSTAMP:' + stamp(),
        'DTSTART;VALUE=DATE:' + compactDate(item.recoverBy),
        'DTEND;VALUE=DATE:' + nextDay(item.recoverBy),
        'SUMMARY:' + escapeText(summary),
        'DESCRIPTION:' + escapeText(description),
        'BEGIN:VALARM',
        'TRIGGER:-P1D',
        'ACTION:DISPLAY',
        'DESCRIPTION:Payment due tomorrow',
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR',
    ];
    return lines.join('\r\n');
};

const getFile = (item) => new File(Paths.document, 'groupsplit-' + item.id + '.ics');

const writeIcsFile = async (item) => {
    try {
        const file = getFile(item);
        if (!file.exists) {
            file.create();
        }
        await file.write(buildIcs(item));
        return file;
    } catch (error) {
        console.log('ICS write failed', error);
        return null;
    }
};

const deleteIcsFile = (item) => {
    try {
        const file = getFile(item);
        if (file.exists) {
            file.delete();
        }
    } catch (error) {
        console.log('ICS delete failed', error);
    }
};

const shareIcsFile = async (item) => {
    const file = await writeIcsFile(item);
    if (file === null) {
        return false;
    }
    if (!(await Sharing.isAvailableAsync())) {
        return false;
    }
    await Sharing.shareAsync(file.uri, {
        mimeType: 'text/calendar',
        UTI: 'com.apple.ical.ics',
        dialogTitle: 'Add to calendar',
    });
    return true;
};

export { writeIcsFile, deleteIcsFile, shareIcsFile };