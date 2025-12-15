import { format } from 'date-fns';

export const formatDate = (date, formatStr = 'PPP') => {
    return format(new Date(date), formatStr);
};

export const formatTime = (date) => {
    return format(new Date(date), 'HH:mm');
};
