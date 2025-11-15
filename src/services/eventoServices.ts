import Evento, { IEvento } from '../models/evento';

export const createEvento = async (data: IEvento) => {
  const ev = new Evento(data);
  return await ev.save();
};

//getAllEventos
export const getAllEventos = async () => {
  return await Evento.find();
};

export const getEventoById = async (id: string) => {
  return await Evento.findById(id);
};

export const updateEvento = async (id: string, data: Partial<IEvento>) => {
  return await Evento.findByIdAndUpdate(id, data, { new: true });
}

export const deleteEvento = async (id: string) => {
  return await Evento.deleteOne({ _id: id });
};

export const joinEvento = async (eventoId: string, usuarioId: string) => {
  const evento = await Evento.findById(eventoId);
  if (!evento) {
    throw new Error('Evento no encontrado');
  }

  // Verificar si el usuario ya está unido
  if (evento.participants.includes(usuarioId as any)) {
    throw new Error('Ya estás unido a este evento');
  }

  evento.participants.push(usuarioId as any);
  return await evento.save();
};

export const unjoinEvento = async (eventoId: string, usuarioId: string) => {
  const evento = await Evento.findById(eventoId);
  if (!evento) {
    throw new Error('Evento no encontrado');
  }

  // Verificar si el usuario está unido
  if (!evento.participants.includes(usuarioId as any)) {
    throw new Error('No estás unido a este evento');
  }

  evento.participants.pull(usuarioId);
  return await evento.save();
};

export const getEventoWithParticipants = async (id: string) => {
  return await Evento.findById(id).populate('participants', 'username gmail');
};