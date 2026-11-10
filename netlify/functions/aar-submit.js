const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = createClient(
    'https://ibdeplhebknhyidqywns.supabase.co',
    'sb_publishable_158pAO69sV1qQ9kOgl7NTg_rKlU-V5F'
);

exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ success: false, message: 'Method Not Allowed' })
        };
    }

    try {
        const body = JSON.parse(event.body || '{}');
        const {
            jailSelections,
            valuesFocus,
            activityDate,
            senderName,
            fileName,
            fileData
        } = body;

        if (!activityDate || !senderName) {
            return {
                statusCode: 400,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ success: false, message: 'Activity date and sender name are required.' })
            };
        }

        
        const { data, error } = await supabase
            .from('aar_submissions')
            .insert([
                {
                    jail_selections: jailSelections || '',
                    values_focus: valuesFocus || '',
                    activity_date: activityDate,
                    sender_name: senderName,
                    file_name: fileName || '',
                    file_data: fileData || null
                }
            ]);

        if (error) {
            console.error('Supabase insert error:', error);
            return {
                statusCode: 500,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ success: false, message: error.message })
            };
        }

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ success: true, message: 'AAR submitted successfully.' })
        };

    } catch (error) {
        console.error('Server error:', error);
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ success: false, message: error.message })
        };
    }
};