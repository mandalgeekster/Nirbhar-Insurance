import React, { useState } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { TransactionScreenView } from '../../../types';
import ClaimsScreen from './claims/ClaimsScreen';
import { ArrowUpTrayIcon, GiftIcon } from '../../ui/Icons';
import RenewPolicyScreen from './renew/RenewPolicyScreen';

interface TransactionsScreenProps {
    onFileClaim: (policyId: number) => void;
    onRenewPolicy: (policyId: number) => void;
}

const TransactionsScreen: React.FC<TransactionsScreenProps> = ({ onFileClaim, onRenewPolicy }) => {
    const { t } = useTranslation();
    const [activeView, setActiveView] = useState<TransactionScreenView>(TransactionScreenView.Transactions);

    return (
        <div className="p-4 space-y-6">
             <h2 className="text-3xl font-bold text-text-primary px-2">{t('transactions.title')}</h2>
            <div className="bg-slate-100 p-1 rounded-xl flex space-x-1">
                <TabButton
                    label={t('transactions.title')}
                    isActive={activeView === TransactionScreenView.Transactions}
                    onClick={() => setActiveView(TransactionScreenView.Transactions)}
                />
                <TabButton
                    label={t('claims.tabTitle')}
                    isActive={activeView === TransactionScreenView.Claims}
                    onClick={() => setActiveView(TransactionScreenView.Claims)}
                />
                 <TabButton
                    label={t('renew.tabTitle')}
                    isActive={activeView === TransactionScreenView.Renew}
                    onClick={() => setActiveView(TransactionScreenView.Renew)}
                />
            </div>
            
            <div>
                {activeView === TransactionScreenView.Transactions && <TransactionList />}
                {activeView === TransactionScreenView.Claims && <ClaimsScreen onFileClaim={onFileClaim} />}
                {activeView === TransactionScreenView.Renew && <RenewPolicyScreen onRenewPolicy={onRenewPolicy} />}
            </div>
        </div>
    );
};

const TabButton: React.FC<{label: string, isActive: boolean, onClick: () => void}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full py-2.5 font-semibold text-sm rounded-lg transition-all ${isActive ? 'bg-surface shadow text-primary' : 'text-text-secondary hover:bg-slate-200'}`}
    >
        {label}
    </button>
);


const TransactionList: React.FC = () => {
    const { t } = useTranslation();
    const transactions = [
        { id: 1, type: 'Daily Saving', amount: -10, date: 'Today, 9:00 AM', status: 'Completed', icon: ArrowUpTrayIcon, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 2, type: 'Reward Points', amount: 50, date: 'Yesterday, 2:30 PM', status: 'Credited', icon: GiftIcon, color: 'text-amber-500', bg: 'bg-amber-50' },
        { id: 3, type: 'Daily Saving', amount: -10, date: 'Yesterday, 9:00 AM', status: 'Completed', icon: ArrowUpTrayIcon, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 4, type: 'Instant Saving', amount: -100, date: '2 days ago', status: 'Completed', icon: ArrowUpTrayIcon, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 5, type: 'Daily Saving', amount: -10, date: '2 days ago', status: 'Completed', icon: ArrowUpTrayIcon, color: 'text-blue-500', bg: 'bg-blue-50' },
    ];

    const getTransactionType = (type: string) => {
        const key = `transactions.type.${type.toLowerCase().replace(' ', '')}`;
        const translated = t(key);
        return translated === key ? type : translated;
    }

    const getStatus = (status: string) => {
        const key = `transactions.status.${status.toLowerCase()}`;
        const translated = t(key);
        return translated === key ? status : translated;
    }

    return (
         <div className="bg-surface rounded-2xl shadow-lg p-2">
            <ul className="divide-y divide-slate-100">
                {transactions.map(tx => (
                    <li key={tx.id} className="p-3 flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tx.bg}`}>
                                <tx.icon className={`w-6 h-6 ${tx.color}`} />
                            </div>
                            <div>
                                <p className="font-semibold text-text-primary">{getTransactionType(tx.type)}</p>
                                <p className="text-sm text-text-secondary">{tx.date}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className={`font-bold ${tx.amount > 0 ? 'text-accent' : 'text-text-primary'}`}>
                                {tx.amount > 0 ? `+₹${tx.amount}` : `-₹${Math.abs(tx.amount)}`}
                            </p>
                            <p className="text-sm text-text-secondary">{getStatus(tx.status)}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TransactionsScreen;