const { createClient } = require('@supabase/supabase-js');


const supabase = createClient(
    'https://ibdeplhebknhyidqywns.supabase.co',
    'sb_publishable_158pAO69sV1qQ9kOgl7NTg_rKlU-V5F'
);

exports.handler = async (event, context) => {
    
    if (event.httpMethod !== 'POST') {
        return { 
            statusCode: 405, 
            body: JSON.stringify({ success: false, message: 'Method Not Allowed' }) 
        };
    }

    try {
        const body = JSON.parse(event.body || '{}');
        const username = body.username ? body.username.trim() : '';
        const password = body.password || '';

        if (!username || !password) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, message: 'Username and password are required.' })
            };
        }

        
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('username', username)
            .maybeSingle(); 

        if (error) {
            console.error('Supabase query error:', error);
            return {
                statusCode: 500,
                body: JSON.stringify({ success: false, message: 'Database error occurred.' })
            };
        }

        if (!user) {
            return {
                statusCode: 401,
                body: JSON.stringify({ success: false, message: 'Invalid username or password.' })
            };
        }
        
        
        if (user.password !== password) {
            return {
                statusCode: 401,
                body: JSON.stringify({ success: false, message: 'Invalid username or password.' })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({ success: true, message: 'Login successful' })
        };

    } catch (err) {
        console.error('Server error:', err);
        return {
            statusCode: 500,
            body: JSON.stringify({ success: false, message: 'Internal server error.' })
        };
    }
};