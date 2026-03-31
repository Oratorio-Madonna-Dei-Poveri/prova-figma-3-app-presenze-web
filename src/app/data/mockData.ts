export interface Ragazzo {
  id: string;
  nome: string;
  cognome: string;
  dataNascita: string;
  telefonoGenitori: string;
  squadra: string;
  intolleranze: string[];
  presente?: boolean;
  entrataPosticipata?: string;
  uscitaAnticipata?: string;
  moduloFirmato?: boolean;
}

export interface StaffMember {
  id: string;
  nome: string;
  cognome: string;
  ruolo: 'animatore' | 'staff';
  presente?: boolean;
  presenteRiunione?: boolean;
}

export const mockRagazzi: Ragazzo[] = [
  {
    id: '1',
    nome: 'Marco',
    cognome: 'Rossi',
    dataNascita: '15/03/2015',
    telefonoGenitori: '333 1234567',
    squadra: 'Leoni',
    intolleranze: [],
  },
  {
    id: '2',
    nome: 'Giulia',
    cognome: 'Bianchi',
    dataNascita: '22/07/2014',
    telefonoGenitori: '338 9876543',
    squadra: 'Aquile',
    intolleranze: ['glutine'],
  },
  {
    id: '3',
    nome: 'Luca',
    cognome: 'Verdi',
    dataNascita: '10/01/2016',
    telefonoGenitori: '345 5551234',
    squadra: 'Tigri',
    intolleranze: [],
  },
  {
    id: '4',
    nome: 'Sofia',
    cognome: 'Neri',
    dataNascita: '05/09/2015',
    telefonoGenitori: '349 7778888',
    squadra: 'Leoni',
    intolleranze: ['lattosio'],
  },
  {
    id: '5',
    nome: 'Alessandro',
    cognome: 'Gialli',
    dataNascita: '18/11/2014',
    telefonoGenitori: '320 4445566',
    squadra: 'Aquile',
    intolleranze: [],
  },
  {
    id: '6',
    nome: 'Emma',
    cognome: 'Blu',
    dataNascita: '30/04/2016',
    telefonoGenitori: '347 2223344',
    squadra: 'Tigri',
    intolleranze: [],
  },
  {
    id: '7',
    nome: 'Matteo',
    cognome: 'Viola',
    dataNascita: '12/06/2015',
    telefonoGenitori: '335 6667788',
    squadra: 'Leoni',
    intolleranze: ['glutine', 'frutta secca'],
  },
  {
    id: '8',
    nome: 'Chiara',
    cognome: 'Arancio',
    dataNascita: '25/02/2014',
    telefonoGenitori: '348 9990011',
    squadra: 'Aquile',
    intolleranze: [],
  },
];

export const mockStaff: StaffMember[] = [
  {
    id: 's1',
    nome: 'Paolo',
    cognome: 'Martini',
    ruolo: 'staff',
  },
  {
    id: 's2',
    nome: 'Anna',
    cognome: 'Ferri',
    ruolo: 'staff',
  },
  {
    id: 'a1',
    nome: 'Giovanni',
    cognome: 'Costa',
    ruolo: 'animatore',
  },
  {
    id: 'a2',
    nome: 'Laura',
    cognome: 'Monti',
    ruolo: 'animatore',
  },
  {
    id: 'a3',
    nome: 'Davide',
    cognome: 'Ricci',
    ruolo: 'animatore',
  },
  {
    id: 'a4',
    nome: 'Francesca',
    cognome: 'Serra',
    ruolo: 'animatore',
  },
];

export const squadre = ['Leoni', 'Aquile', 'Tigri', 'Delfini'];
