import { Request, Response } from 'express';
import {
  createEvento,
  getAllEventos,
  getEventoById,
  updateEvento,
  deleteEvento,
  joinEvento,
  unjoinEvento,
  getEventoWithParticipants
} from '../services/eventoServices';

export const createEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await createEvento(req.body);
    res.json(data); // si quieres 201: res.status(201).json(data)
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAlleventoHandler = async (_req: Request, res: Response) => {
  try {
    const data = await getAllEventos();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getEventoByIdHandler = async (req: Request, res: Response) => {
  try {
    const data = await getEventoById(req.params.id);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await updateEvento(req.params.id, req.body);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await deleteEvento(req.params.id);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const joinEventHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const usuarioId = (req as any).user.payload.id; 
    
    const data = await joinEvento(id, usuarioId);
    res.json({ 
      message: "Te has unido al evento exitosamente",
      evento: data 
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const unjoinEventHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const usuarioId = (req as any).user.payload.id; 
    
    const data = await unjoinEvento(id, usuarioId);
    res.json({ 
      message: "Has salido del evento exitosamente",
      evento: data 
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getEventoWithParticipantsHandler = async (req: Request, res: Response) => {
  try {
    const data = await getEventoWithParticipants(req.params.id);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};